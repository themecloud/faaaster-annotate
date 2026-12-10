import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { config, PAGE_KEY } from "./config.js";
import { readState, writeState } from "./lib/cookies.js";
import {
  fetchAnnotations,
  saveAnnotations,
  upsertAnnotation,
  removeAnnotation,
  uploadFile,
  registerUser,
} from "./lib/api.js";
import { mergeLists } from "./lib/sync.js";
import {
  createAnnotation,
  addReply,
  setStatus,
  setScreenshot,
  editComment,
  removeComment,
  reindex,
} from "./lib/model.js";
import { captureAnnotation } from "./lib/capture.js";
import { resolveAnchor, anchorPoint, anchorBox, buildAreaAnchor } from "./lib/anchor.js";
import { pinContext, areaContext, agentTarget } from "./lib/context.js";
import { boundsOf, simplify, encodePoints } from "./lib/geometry.js";
import { t } from "./lib/i18n.js";
import { Toolbar } from "./components/Toolbar.jsx";
import { CaptureOverlay } from "./components/CaptureOverlay.jsx";
import { PinLayer } from "./components/PinLayer.jsx";
import { ShapeLayer } from "./components/ShapeLayer.jsx";
import { Thread } from "./components/Thread.jsx";
import { Composer } from "./components/Composer.jsx";
import { Sidebar } from "./components/Sidebar.jsx";
import { LoginModal } from "./components/LoginModal.jsx";
import { Intro } from "./components/Intro.jsx";
import { OffscreenIndicators } from "./components/OffscreenIndicators.jsx";
import {
  AgentHighlight,
  AgentPanel,
  useAgentChannel,
  useNavigationGuard,
} from "./components/AgentPanel.jsx";
import {
  CAPTURE_MAX_CHARS,
  blobToDataUrl,
  openedFromDashboard,
  panelRequested,
  panelSite,
} from "./lib/panel.js";
import { pageUrl, shellUrl } from "./lib/shell.js";

// Under this width the sidebar covers the page (styles.css).
const NARROW = 640;

/** The shell's state, followed while this page is its frame (lib/shell.js). */
function useShellState(shell) {
  const [state, setState] = useState(() => (shell ? shell.getState() : null));
  useEffect(() => (shell ? shell.subscribe(setState) : undefined), [shell]);
  return state;
}

function initialState() {
  const cookie = readState();
  const identity =
    config.wpUser && config.wpEmail
      ? { name: config.wpUser, email: config.wpEmail }
      : cookie.username && cookie.email
        ? { name: cookie.username, email: cookie.email }
        : null;
  const mode =
    config.forcedAnnotate === "true"
      ? "comment"
      : config.forcedAnnotate === "false"
        ? "browse"
        : cookie.annotateMode
          ? "comment"
          : "browse";
  return { cookie, identity, mode };
}

// Pen of the drawing tool: the « Nouveau » status color, like a fresh pin.
const PEN = { color: "#f43f5e", width: 3 };
// Margin around a drawing's strokes: its zone (anchor box and capture).
const DRAW_PADDING = 24;
const MAX_STROKES = 64;
// Points stored for a drawing, all strokes together: every annotation of an
// application lives in one Firestore document.
const MAX_STORED_POINTS = 1200;

// The context helps whoever handles the annotation; failing to read it never
// blocks the annotation itself.
function safeContext(read) {
  try {
    return read();
  } catch (error) {
    console.warn("[faaaster-annotate] context skipped", error);
    return undefined;
  }
}

function storedStrokes(strokes) {
  let epsilon = 1;
  let simplified = strokes.map((stroke) => simplify(stroke, epsilon));
  const total = () => simplified.reduce((n, stroke) => n + stroke.length, 0);
  while (total() > MAX_STORED_POINTS && epsilon < 64) {
    epsilon *= 2;
    simplified = strokes.map((stroke) => simplify(stroke, epsilon));
  }
  return simplified;
}

// Draft of a drawing from its strokes (document coordinates). `forms` tells
// for each stroke whether it was redrawn as an ellipse; `originals` keeps the
// hand-drawn stroke of an ellipse, for undo.
function drawingDraft(strokes, forms, originals) {
  const bounds = boundsOf(strokes);
  const root = document.documentElement;
  const left = Math.max(0, Math.floor(bounds.left - DRAW_PADDING));
  const top = Math.max(0, Math.floor(bounds.top - DRAW_PADDING));
  const right = Math.min(root.scrollWidth, Math.ceil(bounds.left + bounds.width + DRAW_PADDING));
  const bottom = Math.min(root.scrollHeight, Math.ceil(bounds.top + bounds.height + DRAW_PADDING));
  const area = { left, top, width: Math.max(1, right - left), height: Math.max(1, bottom - top) };
  const rect = {
    left: left - window.scrollX,
    top: top - window.scrollY,
    width: area.width,
    height: area.height,
  };
  const start = strokes[strokes.length - 1][0];
  const hint = { x: start.x - window.scrollX, y: start.y - window.scrollY };
  const anchor = buildAreaAnchor(rect, "drawing", hint);
  return {
    kind: "drawing",
    el: anchor.el,
    anchor,
    area,
    strokes,
    forms,
    originals,
    shape: {
      w: area.width,
      h: area.height,
      color: PEN.color,
      width: PEN.width,
      strokes: storedStrokes(strokes).map((stroke) => encodePoints(stroke, left, top)),
      forms,
    },
    context: safeContext(() => areaContext(anchor.el, rect)),
  };
}

function isTextEntry(node) {
  return (
    node instanceof Element &&
    !!node.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')
  );
}

// Recompute every pin position (viewport coordinates) on scroll, resize and
// DOM mutations. Pins are rendered position:fixed so this is the single
// source of truth for placement.
function usePositions(annotations, draft) {
  const [positions, setPositions] = useState({});
  const resolvedRef = useRef(new Map());
  const frameRef = useRef(0);

  const compute = useCallback(() => {
    frameRef.current = 0;
    const cache = resolvedRef.current;
    const next = {};
    for (const a of annotations) {
      let resolved = cache.get(a.id);
      if (resolved === undefined || (resolved && !resolved.el.isConnected)) {
        resolved = resolveAnchor(a);
        cache.set(a.id, resolved);
      }
      const point = resolved ? anchorPoint(resolved) : null;
      next[a.id] = point ? { ...point, legacy: resolved.legacy } : null;
    }
    if (draft && draft.kind === "pin") {
      const rect = draft.el.isConnected ? draft.el.getBoundingClientRect() : null;
      next.__draft = rect
        ? {
            x: rect.left + rect.width * draft.anchor.relX,
            y: rect.top + rect.height * draft.anchor.relY,
          }
        : null;
    } else if (draft) {
      const { frag } = draft.anchor;
      next.__draft = draft.el.isConnected
        ? anchorPoint({ el: draft.el, relX: frag.x, relY: frag.y, relW: frag.w, relH: frag.h })
        : null;
    }
    setPositions(next);
  }, [annotations, draft]);

  const schedule = useCallback(() => {
    if (!frameRef.current) {
      frameRef.current = requestAnimationFrame(compute);
    }
  }, [compute]);

  useEffect(() => {
    resolvedRef.current = new Map();
    compute();
  }, [compute]);

  useEffect(() => {
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule);
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
    });
    const resizer = new ResizeObserver(schedule);
    resizer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      mutations.disconnect();
      resizer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [schedule]);

  return positions;
}

/**
 * The widget of a page. `shell`: the panel's shell when this page is its
 * frame (lib/shell.js) — the shell then holds the sidebar and the agent's
 * channel, this page keeps the toolbar, the pins and the inspector.
 */
export function App({ shell = null }) {
  const framed = Boolean(shell);
  const shellState = useShellState(shell);
  const init = useMemo(initialState, []);
  const [annotations, setAnnotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState(init.mode);
  const [identity, setIdentity] = useState(init.identity);
  const [pinsVisible, setPinsVisible] = useState(true);
  // The agent's panel: only with the marker or ?fa_panel= (question 15). In
  // the shell's frame, the shell runs it. In a page of its own, the panel
  // opens in the shell (lib/shell.js); in the page itself only with
  // ?fa_panel= (the page the plugin served instead of the shell, or one that
  // refuses the shell's frame), where it opens at once.
  const agentSite = useMemo(() => (!framed && panelRequested() ? panelSite() : null), [framed]);
  const inlinePanel = useMemo(() => !framed && openedFromDashboard(), [framed]);
  const [ownSidebarOpen, setOwnSidebarOpen] = useState(
    () => Boolean(agentSite) && inlinePanel
  );
  const [ownSidebarTab, setOwnSidebarTab] = useState(() =>
    agentSite && inlinePanel ? "agent" : "tasks"
  );
  const sidebarOpen = framed ? shellState.sidebarOpen : ownSidebarOpen;
  const sidebarTab = framed ? shellState.tab : ownSidebarTab;
  const closeSidebar = () => (framed ? shell.close() : setOwnSidebarOpen(false));
  const narrow = () => (framed ? shell.narrow() : window.innerWidth < NARROW);
  // The iframe loads the first time the tab opens, and stays.
  const [agentLoaded, setAgentLoaded] = useState(false);
  // « Show the agent »: null | "pin" | "region"
  const [ownAgentPick, setOwnAgentPick] = useState(null);
  const agentPick = framed ? shellState.agentPick : ownAgentPick;
  const setAgentPick = framed ? shell.setAgentPick : setOwnAgentPick;
  const [agentNotice, setAgentNotice] = useState(null);
  const channel = useAgentChannel(agentSite, { onClose: () => setOwnSidebarOpen(false) });
  const agent = framed
    ? {
        connected: shellState.agent.connected,
        identity: shellState.agent.identity,
        busy: shellState.agent.busy,
        writeAnnotation: shell.writeAnnotation,
      }
    : channel;
  // In the shell's frame, going to another page keeps the agent's answer.
  useNavigationGuard(!framed && channel.busy);
  // A member connected in the agent's panel signs with their verified
  // identity; anyone else with the identity they declared.
  const author = agent.identity || identity;
  // Their notes go through the agent, which writes them under that identity.
  const agentWriteRef = useRef(null);
  agentWriteRef.current = agent.connected ? agent.writeAnnotation : null;
  const [openId, setOpenId] = useState(null);
  // { kind: "pin", el, anchor, context }
  // | { kind: "region", el, anchor, context }
  // | { kind: "drawing", el, anchor, context, area, strokes, forms, originals, shape }
  const [draft, setDraft] = useState(null);
  const [tool, setTool] = useState("pin");
  const [loginOpen, setLoginOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(init.cookie.showIntro);
  // Optimistic until the upstream upload route says 404 (GCS-via-Next
  // not deployed yet) — then the attachments UI hides for the session.
  const [uploadsEnabled, setUploadsEnabled] = useState(true);

  const positions = usePositions(annotations, draft);

  useEffect(() => {
    if (agentSite && sidebarOpen && sidebarTab === "agent") setAgentLoaded(true);
  }, [agentSite, sidebarOpen, sidebarTab]);

  useEffect(() => {
    if (!agentNotice) return;
    const timer = window.setTimeout(() => setAgentNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [agentNotice]);

  // Keep the cookie in sync — PHP reads it to decide whether to load us.
  useEffect(() => {
    writeState({
      username: identity ? identity.name : false,
      email: identity ? identity.email : false,
      annotateMode: mode === "comment",
      showIntro,
      disabled: false,
    });
  }, [identity, mode, showIntro]);

  useEffect(() => {
    fetchAnnotations()
      .then((data) => setAnnotations(reindex(data)))
      .catch((error) => console.error("[faaaster-annotate] load failed", error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      // Undo the last stroke of a drawing being written (not inside a field:
      // there ⌘Z undoes the text).
      if (
        draft &&
        draft.kind === "drawing" &&
        (event.metaKey || event.ctrlKey) &&
        !event.shiftKey &&
        event.key.toLowerCase() === "z" &&
        !isTextEntry(event.composedPath()[0])
      ) {
        event.preventDefault();
        undoStroke();
        return;
      }
      if (event.key !== "Escape") return;
      if (agentPick) setAgentPick(null);
      else if (draft) setDraft(null);
      else if (openId) setOpenId(null);
      else if (sidebarOpen) closeSidebar();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [agentPick, draft, openId, sidebarOpen]);

  // Local state goes through a ref so two updates in the same render cycle
  // (e.g. reply then status change) can't overwrite each other.
  const annotationsRef = useRef(annotations);
  annotationsRef.current = annotations;
  // Ids created/edited (resp. deleted) this session — drives the merge with
  // concurrent server changes.
  const touchedRef = useRef(new Set());
  const deletedRef = useRef(new Set());
  // Comment bodies deleted this session ("annotationId::bodyKey"), so a poll
  // merge against a stale server read can't resurrect them.
  const deletedBodiesRef = useRef(new Set());
  // All network writes are serialized through this promise chain.
  const queueRef = useRef(Promise.resolve());
  // Optimistic until the upstream API says otherwise (404 on /annotation).
  const unitOpsRef = useRef(true);

  const apply = useCallback((updater) => {
    const next = updater(annotationsRef.current);
    annotationsRef.current = next;
    setAnnotations(next);
  }, []);

  // Pull the server state and fold it into ours (other users' changes).
  const refresh = useCallback(async () => {
    const server = await fetchAnnotations();
    const merged = mergeLists(
      server,
      annotationsRef.current,
      touchedRef.current,
      deletedRef.current,
      deletedBodiesRef.current
    );
    if (JSON.stringify(merged) !== JSON.stringify(annotationsRef.current)) {
      annotationsRef.current = merged;
      setAnnotations(merged);
    }
  }, []);

  // Legacy save path: merge with the server first to shrink the
  // lost-update window, then rewrite the whole page array.
  const mergeSave = useCallback(async () => {
    try {
      await refresh();
    } catch (e) {
      // Server unreachable for the merge read — save local state anyway.
    }
    await saveAnnotations(annotationsRef.current);
  }, [refresh]);

  // The server assigns the immutable site-wide number on creation; reflect it
  // locally (no re-save).
  const reflectNumber = useCallback(
    (id, number) => {
      if (number == null) return;
      apply((prev) =>
        prev.map((a) => (a.id === id && a.number !== number ? { ...a, number } : a))
      );
    },
    [apply]
  );

  const runOp = useCallback(
    async (op) => {
      const viaAgent = agentWriteRef.current;
      if (viaAgent) {
        try {
          if (op.type === "delete") {
            await viaAgent({ op: "delete", url: PAGE_KEY, id: op.id });
          } else {
            const annotation = annotationsRef.current.find((a) => a.id === op.id);
            if (!annotation) return;
            const result = await viaAgent({ op: "upsert", url: PAGE_KEY, annotation });
            reflectNumber(op.id, result.number);
          }
          return;
        } catch (error) {
          console.warn(
            "[faaaster-annotate] the agent did not write the note, the site's relay does",
            error
          );
        }
      }
      if (unitOpsRef.current) {
        try {
          if (op.type === "delete") {
            await removeAnnotation(op.id);
          } else {
            // Send the freshest local version at execution time.
            const annotation = annotationsRef.current.find((a) => a.id === op.id);
            if (annotation) {
              const result = await upsertAnnotation(annotation);
              if (result) reflectNumber(op.id, result.number);
            }
          }
          return;
        } catch (error) {
          if (!error.unsupported) throw error;
          unitOpsRef.current = false;
        }
      }
      await mergeSave();
    },
    [mergeSave, reflectNumber]
  );

  const persist = useCallback(
    (updater, op) => {
      apply(updater);
      if (op.type === "delete") deletedRef.current.add(op.id);
      else touchedRef.current.add(op.id);
      queueRef.current = queueRef.current
        .then(() => runOp(op))
        .catch((error) =>
          console.error("[faaaster-annotate] save failed", error)
        );
    },
    [apply, runOp]
  );

  // Poll for other users' annotations (serialized with writes).
  useEffect(() => {
    if (!config.pollInterval) return;
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      queueRef.current = queueRef.current.then(() =>
        refresh().catch(() => {})
      );
    }, config.pollInterval);
    return () => clearInterval(timer);
  }, [refresh]);

  const requireIdentity = useCallback(() => {
    if (author) return true;
    setLoginOpen(true);
    return false;
  }, [author]);

  const changeMode = (next) => {
    setMode(next);
    setDraft(null);
    if (next === "comment") {
      setShowIntro(false);
      if (!author) setLoginOpen(true);
    } else {
      setOpenId(null);
    }
  };

  const changeTool = (next) => {
    setTool(next);
    setDraft(null);
  };

  const startAgentPick = (kind) => {
    setAgentPick(kind);
    setAgentNotice(null);
    if (!kind) return;
    setDraft(null);
    setOpenId(null);
    // the sidebar covers the page on a phone
    if (narrow()) closeSidebar();
  };

  // The shell's « show the agent » starts a pick here: what was being
  // written gives way, like a pick started from this page.
  useEffect(() => {
    if (!framed || !agentPick) return;
    setDraft(null);
    setOpenId(null);
  }, [framed, agentPick]);

  // « Show the agent »: the element or the zone, its context and a cropped
  // capture go to the agent, which joins them to the client's next message
  // (conception du panneau, § 5). The capture is best effort.
  const showAgent = async (spec, context) => {
    setAgentPick(null);
    if (framed) shell.openAgent();
    else {
      setOwnSidebarTab("agent");
      setOwnSidebarOpen(true);
    }
    let capture = null;
    try {
      const { blob } = await captureAnnotation(spec);
      const dataUrl = await blobToDataUrl(blob);
      if (dataUrl.length <= CAPTURE_MAX_CHARS) capture = dataUrl;
      else console.warn("[faaaster-annotate] agent capture too large", { length: dataUrl.length });
    } catch (error) {
      console.warn("[faaaster-annotate] agent capture skipped", error);
    }
    const payload = {
      url: window.location.href,
      title: document.title || null,
      context: context || { v: 1 },
      capture,
    };
    if (framed) {
      shell.sendContext(payload);
      return;
    }
    const sent = channel.post("context", payload);
    if (!sent) console.warn("[faaaster-annotate] the agent is not reachable");
    setAgentNotice(sent ? t.agentContextSent : t.agentContextFailed);
  };

  const onPick = (el, x, y, anchor) => {
    if (agentPick) {
      showAgent(
        { kind: "pin", el, relX: anchor.relX, relY: anchor.relY },
        safeContext(() => ({ ...pinContext(el, x, y), ...agentTarget(el) }))
      );
      return;
    }
    if (!requireIdentity()) return;
    setOpenId(null);
    setDraft({ kind: "pin", el, anchor, context: safeContext(() => pinContext(el, x, y)) });
  };

  // `rect`: the dragged rectangle, viewport coordinates.
  const onRegion = (rect) => {
    if (agentPick) {
      const anchor = buildAreaAnchor(rect, "region");
      showAgent(
        {
          kind: "region",
          area: {
            left: rect.left + window.scrollX,
            top: rect.top + window.scrollY,
            width: rect.width,
            height: rect.height,
          },
        },
        safeContext(() => ({ ...areaContext(anchor.el, rect), ...agentTarget(anchor.el) }))
      );
      return;
    }
    if (!requireIdentity()) return;
    setOpenId(null);
    const anchor = buildAreaAnchor(rect, "region");
    setDraft({
      kind: "region",
      el: anchor.el,
      anchor,
      context: safeContext(() => areaContext(anchor.el, rect)),
    });
  };

  // `points`: one stroke, document coordinates; `original`: the hand-drawn
  // stroke when `points` is the ellipse it was recognized as.
  const onStroke = (points, original) => {
    if (!requireIdentity()) return;
    setOpenId(null);
    setDraft((current) => {
      const base =
        current && current.kind === "drawing"
          ? current
          : { strokes: [], forms: [], originals: [] };
      if (base.strokes.length >= MAX_STROKES) return current;
      return drawingDraft(
        [...base.strokes, points],
        [...base.forms, original ? "ellipse" : "stroke"],
        [...base.originals, original]
      );
    });
  };

  // First undo of an ellipse gives back the hand-drawn stroke, the next one
  // removes it; the last stroke gone, the draft goes too.
  const undoStroke = () => {
    setDraft((current) => {
      if (!current || current.kind !== "drawing") return current;
      const i = current.strokes.length - 1;
      if (current.originals[i]) {
        const strokes = current.strokes.slice();
        const forms = current.forms.slice();
        const originals = current.originals.slice();
        strokes[i] = originals[i];
        forms[i] = "stroke";
        originals[i] = null;
        return drawingDraft(strokes, forms, originals);
      }
      if (i <= 0) return null;
      return drawingDraft(
        current.strokes.slice(0, -1),
        current.forms.slice(0, -1),
        current.originals.slice(0, -1)
      );
    });
  };

  // Background context screenshot: captured right after creation, uploaded,
  // then patched into the annotation through a unit upsert. Entirely best
  // effort — any failure just means no screenshot.
  const attachScreenshot = useCallback(
    (id, spec) => {
      captureAnnotation(spec)
        .then(({ blob, width, height }) => {
          const ext = blob.type === "image/webp" ? "webp" : "jpg";
          const file = new File([blob], "capture-" + id.replace("#", "") + "." + ext, {
            type: blob.type,
          });
          return uploadFile(file).then((uploaded) => {
            persist(
              (prev) =>
                prev.map((a) =>
                  a.id === id
                    ? setScreenshot(a, { url: uploaded.url, w: width, h: height })
                    : a
                ),
              { type: "upsert", id }
            );
          });
        })
        .catch((error) => {
          if (error && error.unsupported) setUploadsEnabled(false);
          else console.warn("[faaaster-annotate] screenshot skipped", error);
        });
    },
    [persist]
  );

  const submitDraft = (text, attachments) => {
    if (!draft || !author) return;
    const annotation = createAnnotation({
      text,
      creator: author,
      anchor: draft.anchor,
      attachments,
      context: draft.context,
      shape: draft.kind === "drawing" ? draft.shape : undefined,
    });
    // What to capture, read BEFORE the draft is cleared (the capture runs
    // right after): the pin's element and point, the zone as it is now, the
    // drawing's box and strokes.
    let spec = { kind: "pin", el: draft.el, relX: draft.anchor.relX, relY: draft.anchor.relY };
    if (draft.kind === "region") {
      const box = positions.__draft && positions.__draft.box;
      if (box) {
        spec = {
          kind: "region",
          area: {
            left: box.left + window.scrollX,
            top: box.top + window.scrollY,
            width: box.width,
            height: box.height,
          },
        };
      }
    } else if (draft.kind === "drawing") {
      spec = {
        kind: "drawing",
        area: draft.area,
        drawing: { strokes: draft.strokes, color: PEN.color, width: PEN.width },
      };
    }
    setDraft(null);
    persist((prev) => reindex([...prev, annotation]), {
      type: "upsert",
      id: annotation.id,
    });
    setOpenId(annotation.id);
    if (uploadsEnabled) attachScreenshot(annotation.id, spec);
  };

  const onReply = (id, text, attachments) => {
    if (!author) return;
    persist(
      (prev) =>
        prev.map((a) => (a.id === id ? addReply(a, text, author, attachments) : a)),
      { type: "upsert", id }
    );
  };

  const onStatus = (id, status) => {
    persist(
      (prev) => prev.map((a) => (a.id === id ? setStatus(a, status) : a)),
      { type: "upsert", id }
    );
  };

  const onDelete = (id) => {
    if (!window.confirm(t.deleteConfirm)) return;
    setOpenId(null);
    persist((prev) => reindex(prev.filter((a) => a.id !== id)), {
      type: "delete",
      id,
    });
  };

  const onEditComment = (id, key, value) => {
    persist((prev) => prev.map((a) => (a.id === id ? editComment(a, key, value) : a)), {
      type: "upsert",
      id,
    });
  };

  const onDeleteComment = (id, key) => {
    deletedBodiesRef.current.add(id + "::" + key);
    persist((prev) => prev.map((a) => (a.id === id ? removeComment(a, key) : a)), {
      type: "upsert",
      id,
    });
  };

  const onLogin = (name, email) => {
    setIdentity({ name, email });
    setLoginOpen(false);
    registerUser(name, email);
  };

  const onSelect = (id) => {
    if (narrow()) closeSidebar();
    const annotation = annotations.find((a) => a.id === id);
    if (!annotation) return;
    const resolved = resolveAnchor(annotation);
    if (!resolved) return;
    const box = anchorBox(resolved);
    if (box && !resolved.fixed) {
      // A zone: center it, or show its top when it is taller than the screen
      // (its pin sits at the top-right corner).
      const margin = 80;
      const delta =
        box.height < window.innerHeight - 2 * margin
          ? box.top + box.height / 2 - window.innerHeight / 2
          : box.top - margin;
      window.scrollBy({ top: delta, behavior: "smooth" });
    } else if (!box) {
      resolved.el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setPinsVisible(true);
    window.setTimeout(() => setOpenId(id), 350);
  };

  // Deep link: #fa=<annotationId> scrolls to the pin and opens its thread
  // (the dashboard generates page links as ...?annotate=true#fa=<id>).
  useEffect(() => {
    if (loading) return;
    const match = /#fa=([^&]+)/.exec(window.location.hash);
    if (!match) return;
    const id = decodeURIComponent(match[1]);
    if (annotationsRef.current.find((a) => a.id === id)) onSelect(id);
  }, [loading]);

  const onDisable = () => {
    writeState({
      username: identity ? identity.name : false,
      email: identity ? identity.email : false,
      annotateMode: false,
      showIntro: false,
      disabled: true,
    });
    const url = new URL(window.location.href);
    url.searchParams.delete("t");
    // from the shell's frame, the whole window goes to the page
    if (framed) shell.leave(pageUrl(url.href));
    else window.location.href = url.href;
  };

  // The shell's sidebar lists this page's annotations; its actions run here.
  useEffect(() => {
    if (!framed) return;
    shell.setPage({
      annotations,
      positions,
      activeId: openId,
      identity: author,
      pathname: window.location.pathname,
      onSelect,
      onReply,
      onStatus,
      onEditComment,
      onDeleteComment,
    });
  });
  useEffect(() => {
    if (!framed) return;
    const leave = () => shell.setPage(null);
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [framed]);

  const toggleTasks = () => {
    if (framed) shell.toggleTasks();
    else if (ownSidebarOpen && ownSidebarTab === "tasks") setOwnSidebarOpen(false);
    else {
      setOwnSidebarTab("tasks");
      setOwnSidebarOpen(true);
    }
  };

  const toggleAgent = () => {
    if (framed) shell.toggleAgent();
    // the panel opens in the shell, the page in its frame
    else if (!inlinePanel) window.location.href = shellUrl(window.location.href);
    else if (ownSidebarOpen && ownSidebarTab === "agent") setOwnSidebarOpen(false);
    else {
      setOwnSidebarTab("agent");
      setOwnSidebarOpen(true);
    }
  };

  const open = annotations.find((a) => a.id === openId);
  const openPos = openId ? positions[openId] : null;

  return (
    <div class={"fa-root" + (sidebarOpen && !framed ? " fa-root-sidebar" : "")}>
      <CaptureOverlay
        active={
          Boolean(agentPick) ||
          (mode === "comment" &&
            !loginOpen &&
            // A drawing takes more strokes while its composer is open.
            (!draft || (tool === "draw" && draft.kind === "drawing")))
        }
        tool={agentPick || tool}
        onPick={onPick}
        onRegion={onRegion}
        onStroke={onStroke}
      />
      {pinsVisible && (
        <ShapeLayer
          annotations={annotations}
          positions={positions}
          openId={openId}
          draft={draft}
          draftPos={draft ? positions.__draft : null}
        />
      )}
      {pinsVisible && (
        <PinLayer
          annotations={annotations}
          positions={positions}
          openId={openId}
          onOpen={(id) => {
            setDraft(null);
            setOpenId(id === openId ? null : id);
          }}
          draftPos={draft ? positions.__draft : null}
        />
      )}
      {draft && positions.__draft && (
        <Composer
          pos={positions.__draft}
          onSubmit={submitDraft}
          onCancel={() => setDraft(null)}
          uploadsEnabled={uploadsEnabled}
          onUploadUnsupported={() => setUploadsEnabled(false)}
          drawing={draft.kind === "drawing"}
          onUndo={undoStroke}
        />
      )}
      {open && openPos && (
        <Thread
          annotation={open}
          pos={openPos}
          identity={author}
          onReply={(text, attachments) => onReply(open.id, text, attachments)}
          onStatus={(status) => onStatus(open.id, status)}
          onDelete={() => onDelete(open.id)}
          onEditComment={(key, value) => onEditComment(open.id, key, value)}
          onDeleteComment={(key) => onDeleteComment(open.id, key)}
          onClose={() => setOpenId(null)}
          uploadsEnabled={uploadsEnabled}
          onUploadUnsupported={() => setUploadsEnabled(false)}
        />
      )}
      {pinsVisible && <OffscreenIndicators positions={positions} />}
      {!framed && channel.highlight && (
        <AgentHighlight target={channel.highlight} onDone={channel.clearHighlight} />
      )}
      {!framed && (
        <Sidebar
          open={sidebarOpen}
          tab={sidebarTab}
          agentFramed={channel.mode === "frame"}
          agent={
            agentSite && inlinePanel ? (
              <AgentPanel
                site={agentSite}
                channel={channel}
                load={agentLoaded}
                picking={agentPick}
                onPick={startAgentPick}
                notice={agentNotice}
              />
            ) : null
          }
          annotations={annotations}
          positions={positions}
          activeId={openId}
          identity={author}
          onSelect={onSelect}
          onReply={onReply}
          onStatus={onStatus}
          onEditComment={onEditComment}
          onDeleteComment={onDeleteComment}
          onClose={() => setOwnSidebarOpen(false)}
        />
      )}
      {showIntro && mode !== "comment" && (
        <Intro onDismiss={() => setShowIntro(false)} />
      )}
      {loginOpen && (
        <LoginModal
          onLogin={onLogin}
          onCancel={() => {
            setLoginOpen(false);
            setMode("browse");
          }}
        />
      )}
      <Toolbar
        mode={mode}
        onMode={changeMode}
        tool={tool}
        onTool={changeTool}
        pinsVisible={pinsVisible}
        onTogglePins={() => setPinsVisible(!pinsVisible)}
        sidebarOpen={sidebarOpen && sidebarTab === "tasks"}
        onToggleSidebar={toggleTasks}
        agent={framed ? shellState.agent.available : Boolean(agentSite)}
        agentOpen={sidebarOpen && sidebarTab === "agent"}
        agentBusy={agent.busy}
        onToggleAgent={toggleAgent}
        count={annotations.length}
        loading={loading}
        onDisable={onDisable}
      />
    </div>
  );
}
