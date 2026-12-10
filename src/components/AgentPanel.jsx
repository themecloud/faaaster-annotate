import { useCallback, useEffect, useRef, useState } from "preact/hooks";
import { t } from "../lib/i18n.js";
import {
  clearMarker,
  embedUrl,
  guardNavigation,
  highlightTarget,
  pageMessage,
  previewCss,
  readPanelMessage,
  setMarker,
} from "../lib/panel.js";
import { IconExternal, IconPin, IconRegion } from "./icons.jsx";

const HIGHLIGHT_MS = 4000;
const POPUP_WIDTH = 440;
// a connected member's note: the agent's answer, else the relay writes it
const ANNOTATION_WAIT_MS = 20000;

function pageDocument(page) {
  if (!page.document) return document;
  const doc = page.document();
  if (!doc) console.warn("[faaaster-annotate] the page is not reachable");
  return doc;
}

function requestId() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

// S1: the site's Content-Security-Policy refuses the agent's frame.
function blocksFrame(event, origin) {
  const directive = String(event.effectiveDirective || event.violatedDirective || "");
  return (
    /^(frame-src|child-src|default-src)\b/.test(directive) &&
    String(event.blockedURI || "").startsWith(origin)
  );
}

/**
 * The channel with the agent: the iframe in the sidebar, or the detached
 * window when the site's policy refuses the frame (S1, S3). Both talk the
 * same vocabulary, to the agent's origin only.
 *
 * `page`: where the agent's requests take effect. By default this page; in
 * the shell, the page in its frame:
 *   document()      the page's document (highlight, preview-css)
 *   reload(scope)   show a change written to the site
 *   onClose()       the frame's close button
 */
export function useAgentChannel(site, page = {}) {
  const frameRef = useRef(null);
  const pageRef = useRef(page);
  pageRef.current = page;
  const popupRef = useRef(null);
  // "frame" | "blocked" (the site refuses the frame)
  const [mode, setMode] = useState("frame");
  // null | "open" | "closed" | "refused" (the detached window)
  const [detached, setDetached] = useState(null);
  const [connected, setConnected] = useState(false);
  // the member's verified identity, which signs their notes while connected
  const [identity, setIdentity] = useState(null);
  const [busy, setBusy] = useState(false);
  const [highlight, setHighlight] = useState(null);
  const connectedRef = useRef(false);
  connectedRef.current = connected;
  // notes handed to the agent, waiting for its answer (annotation-saved)
  const pendingRef = useRef(new Map());

  const settlePending = useCallback((reason) => {
    for (const [id, entry] of pendingRef.current) {
      window.clearTimeout(entry.timer);
      entry.reject(new Error(reason));
      pendingRef.current.delete(id);
    }
  }, []);

  const post = useCallback(
    (type, payload) => {
      if (!site) return false;
      const popup = popupRef.current;
      const target =
        popup && !popup.closed
          ? popup
          : frameRef.current && frameRef.current.contentWindow;
      if (!target) return false;
      target.postMessage(pageMessage(type, payload), site.origin);
      return true;
    },
    [site]
  );

  useEffect(() => {
    if (!site) return;
    const onMessage = (event) => {
      const message = readPanelMessage(event, {
        origin: site.origin,
        sources: [frameRef.current && frameRef.current.contentWindow, popupRef.current].filter(
          Boolean
        ),
      });
      if (!message) return;
      switch (message.type) {
        case "connected":
          setMarker();
          setConnected(true);
          setIdentity(message.payload.identity);
          break;
        case "disconnected":
          clearMarker();
          setConnected(false);
          setIdentity(null);
          setBusy(false);
          settlePending("disconnected");
          break;
        case "annotation-saved": {
          const entry = pendingRef.current.get(message.payload.requestId);
          if (!entry) break;
          pendingRef.current.delete(message.payload.requestId);
          window.clearTimeout(entry.timer);
          if (message.payload.ok) entry.resolve({ number: message.payload.number });
          else entry.reject(new Error(message.payload.error || "refused"));
          break;
        }
        case "turn-state":
          setBusy(message.payload.busy);
          break;
        case "highlight": {
          const doc = pageDocument(pageRef.current);
          setHighlight(doc ? highlightTarget(message.payload, doc) : null);
          break;
        }
        case "preview-css": {
          const doc = pageDocument(pageRef.current);
          if (doc) previewCss(message.payload.css, doc);
          break;
        }
        case "reload":
          if (pageRef.current.reload) pageRef.current.reload(message.payload.scope);
          else window.location.reload();
          break;
        case "close":
          if (pageRef.current.onClose) pageRef.current.onClose();
          break;
        default:
          break;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [site, settlePending]);

  // S1: listened before the frame loads, for the whole page.
  useEffect(() => {
    if (!site) return;
    const onViolation = (event) => {
      if (!blocksFrame(event, site.origin)) return;
      console.warn("[faaaster-annotate] the site's policy refuses the agent frame", {
        directive: event.effectiveDirective || event.violatedDirective,
      });
      setMode("blocked");
    };
    document.addEventListener("securitypolicyviolation", onViolation);
    return () => document.removeEventListener("securitypolicyviolation", onViolation);
  }, [site]);

  // The detached window closed: its session stays, the page loses the link.
  useEffect(() => {
    if (detached !== "open") return;
    const timer = window.setInterval(() => {
      const popup = popupRef.current;
      if (popup && !popup.closed) return;
      setDetached("closed");
      setConnected(false);
      setIdentity(null);
      setBusy(false);
      settlePending("window closed");
    }, 1000);
    return () => window.clearInterval(timer);
  }, [detached, settlePending]);

  // A connected member's note goes to the agent, which writes it under their
  // verified identity: resolves to { number }, rejects when the agent does
  // not answer yes (the caller then writes through the site's relay).
  const writeAnnotation = useCallback(
    (request) =>
      new Promise((resolve, reject) => {
        if (!connectedRef.current) {
          reject(new Error("not connected"));
          return;
        }
        const id = requestId();
        if (!post("annotation", { ...request, requestId: id })) {
          reject(new Error("no agent window"));
          return;
        }
        const timer = window.setTimeout(() => {
          pendingRef.current.delete(id);
          reject(new Error("no answer"));
        }, ANNOTATION_WAIT_MS);
        pendingRef.current.set(id, { resolve, reject, timer });
      }),
    [post]
  );

  // S3: a top-level window of the agent beside the site. A CSP does not limit
  // window.open; the window sees the dashboard's session.
  const openWindow = useCallback(() => {
    if (!site) return;
    const current = popupRef.current;
    if (current && !current.closed) {
      current.focus();
      return;
    }
    const height = Math.min(820, (window.screen.availHeight || 860) - 40);
    const left = Math.max(0, (window.screenX || 0) + window.outerWidth - POPUP_WIDTH - 24);
    const top = Math.max(0, (window.screenY || 0) + 24);
    const popup = window.open(
      embedUrl(site, { framed: Boolean(pageRef.current.reload) }),
      "faaaster-agent",
      "popup,width=" + POPUP_WIDTH + ",height=" + height + ",left=" + left + ",top=" + top
    );
    if (!popup) {
      console.warn("[faaaster-annotate] the browser refused the agent window");
      setDetached("refused");
      return;
    }
    popupRef.current = popup;
    setDetached("open");
  }, [site]);

  return {
    frameRef,
    mode,
    detached,
    connected,
    identity: connected ? identity : null,
    busy,
    highlight,
    clearHighlight: () => setHighlight(null),
    post,
    openWindow,
    writeAnnotation,
  };
}

/** N1: warns before leaving the page while the agent answers. */
export function useNavigationGuard(busy) {
  useEffect(() => {
    if (!busy) return;
    return guardNavigation(t.agentLeaveConfirm);
  }, [busy]);
}

function viewportBox(target, view) {
  if (target.el) {
    if (!target.el.isConnected) return null;
    const r = target.el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }
  const { x, y, width, height } = target.rect;
  return { left: x - view.scrollX, top: y - view.scrollY, width, height };
}

/**
 * What the agent talks about, outlined on the page for a few seconds.
 * `view`: the page's window — in the shell, the frame's, which starts at the
 * shell's top left corner: its coordinates are the shell's.
 */
export function AgentHighlight({ target, onDone, view = window }) {
  const [box, setBox] = useState(null);

  useEffect(() => {
    if (!target) return;
    if (target.el) {
      target.el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      const { x, y, width, height } = target.rect;
      view.scrollTo({
        left: Math.max(0, x + width / 2 - view.innerWidth / 2),
        top: Math.max(0, y + height / 2 - view.innerHeight / 2),
        behavior: "smooth",
      });
    }
    let frame = 0;
    const follow = () => {
      setBox(viewportBox(target, view));
      frame = requestAnimationFrame(follow);
    };
    follow();
    const timer = window.setTimeout(onDone, HIGHLIGHT_MS);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [target, view]);

  if (!target || !box) return null;
  return (
    <div
      class="fa-agent-highlight"
      style={{ left: box.left + "px", top: box.top + "px", width: box.width + "px", height: box.height + "px" }}
    />
  );
}

/**
 * The Agent view: the iframe, loaded the first time the view opens and kept
 * afterwards (a turn goes on while the sidebar shows the annotations), or the
 * detached window when the site refuses the frame. The frame draws its own
 * header; under its composer, « show the agent » an element or a zone of the
 * page.
 */
export function AgentPanel({ site, channel, load, picking, onPick, notice, framed = false }) {
  // the page's widget picks the element or the zone: without it, no picking
  const showBar = channel.connected && Boolean(onPick);
  const note = picking ? (picking === "pin" ? t.agentPickPin : t.agentPickRegion) : notice;
  return (
    <div class="fa-agent-body">
      {channel.mode === "frame" && load && (
        <iframe
          ref={channel.frameRef}
          class="fa-agent-frame"
          src={embedUrl(site, { framed })}
          title={t.agent}
        />
      )}
      {channel.mode === "blocked" && (
        <div class="fa-agent-detached">
          <p>
            {channel.detached === "open"
              ? t.agentWindowOpen
              : channel.detached === "closed"
                ? t.agentWindowClosed
                : channel.detached === "refused"
                  ? t.agentWindowRefused
                  : t.agentBlocked}
          </p>
          <button type="button" class="fa-btn fa-btn-primary" onClick={channel.openWindow}>
            <IconExternal />{" "}
            {channel.detached === "open" ? t.agentWindowFocus : t.agentWindowOpenButton}
          </button>
        </div>
      )}
      {(showBar || note) && (
        <div class="fa-agent-foot">
          {note && (
            <p class="fa-agent-note" role="status">
              {note}
            </p>
          )}
          {showBar && (
            <div class="fa-agent-show">
              <span>{t.agentShow}</span>
              <button
                type="button"
                class={"fa-chip" + (picking === "pin" ? " fa-chip-active" : "")}
                onClick={() => onPick(picking === "pin" ? null : "pin")}
              >
                <IconPin /> {t.agentShowElement}
              </button>
              <button
                type="button"
                class={"fa-chip" + (picking === "region" ? " fa-chip-active" : "")}
                onClick={() => onPick(picking === "region" ? null : "region")}
              >
                <IconRegion /> {t.agentShowRegion}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
