import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { config } from "./config.js";
import { t } from "./lib/i18n.js";
import { INLINE, MARKER, linkOf, panelSite, previewCss } from "./lib/panel.js";
import {
  FRAME_ID,
  SHELL_KEY,
  SHELL_READY,
  SHELL_VERSION,
  leavesFrame,
  shellUrl,
  swapRetouches,
} from "./lib/shell.js";
import {
  AgentHighlight,
  AgentPanel,
  useAgentChannel,
  useNavigationGuard,
} from "./components/AgentPanel.jsx";
import { Sidebar } from "./components/Sidebar.jsx";
import { IconAgent } from "./components/icons.jsx";

// Under this width the sidebar covers the page (src/styles.css).
const NARROW = 640;
const NOTICE_MS = 5000;

const NO_ANNOTATIONS = [];
const NO_POSITIONS = {};

/** The window of the page in the frame; null while it shows another origin. */
function frameView(frame) {
  try {
    const view = frame.contentWindow;
    return view && view.document && view.location.href !== "about:blank" ? view : null;
  } catch (error) {
    console.warn("[faaaster-annotate] the page in the frame is not reachable", error);
    return null;
  }
}

/**
 * The page's links the frame does not open itself: another site and the
 * admin go to the whole window (the shell's guard asks first while the agent
 * answers); a link of the site aimed at the top window stays in the frame.
 */
function onFrameClick(event, view) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  const link = linkOf(event);
  if (!link || link.hasAttribute("download")) return;
  const target = (link.getAttribute("target") || "").toLowerCase();
  if (target && target !== "_self" && target !== "_top" && target !== "_parent") return;
  let url;
  try {
    url = new URL(link.getAttribute("href"), view.document.baseURI);
  } catch (error) {
    console.warn("[faaaster-annotate] link address unreadable", error);
    return;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return;
  if (leavesFrame(url, window.location.origin)) {
    event.preventDefault();
    window.location.href = url.href;
  } else if (target === "_top" || target === "_parent") {
    event.preventDefault();
    view.location.href = url.href;
  }
}

/**
 * The panel's shell (lib/shell.js): the sidebar and the agent's channel; the
 * page in the frame beside it. The page's widget, in the frame, gives the
 * sidebar its annotations (setPage) and reads the shell's state (subscribe).
 */
export function Shell() {
  const frame = useMemo(() => document.getElementById(FRAME_ID), []);
  const site = useMemo(() => panelSite(), []);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tab, setTab] = useState("agent");
  // what the page's widget gives the sidebar; null without it
  const [page, setPage] = useState(null);
  // the page's window, once the frame shows it
  const [view, setView] = useState(null);
  const [agentPick, setAgentPick] = useState(null);
  const [agentNotice, setAgentNotice] = useState(null);
  const reachedRef = useRef(false);
  // the scroll to give back to the page a reload brings back
  const scrollRef = useRef(null);

  const reload = useCallback(
    (scope) => {
      const current = frameView(frame);
      if (!current) {
        window.location.reload();
        return;
      }
      // a change written to the site ends a trial (§ 10)
      previewCss("", current.document);
      if (scope === "css" && config.retouches) {
        swapRetouches(current.document, config.retouches);
        return;
      }
      scrollRef.current = {
        href: current.location.href,
        x: current.scrollX,
        y: current.scrollY,
      };
      current.location.reload();
    },
    [frame]
  );

  const agent = useAgentChannel(site, {
    document: () => {
      const current = frameView(frame);
      return current ? current.document : null;
    },
    reload,
    onClose: () => setSidebarOpen(false),
  });
  // Leaving the shell cuts the agent's answer; going to another page of the
  // site in the frame does not.
  useNavigationGuard(agent.busy);

  // The frame's page: the address bar and the title follow it.
  useEffect(() => {
    if (!frame) {
      console.error("[faaaster-annotate] the shell has no page frame");
      return;
    }
    const onLoad = () => {
      agent.clearHighlight();
      const current = frameView(frame);
      setView(current);
      if (!current) {
        if (!reachedRef.current) {
          // the page refuses the frame: the panel in the page itself
          console.warn("[faaaster-annotate] the page refuses the frame, panel in the page");
          const url = new URL(window.location.href);
          url.searchParams.set(MARKER, INLINE);
          window.location.replace(url.href);
        }
        return;
      }
      if (!reachedRef.current && window.location.hash && !current.location.hash) {
        current.location.hash = window.location.hash;
      }
      reachedRef.current = true;
      const sync = () => {
        try {
          const href = shellUrl(current.location.href);
          if (href !== window.location.href) {
            window.history.replaceState(window.history.state, "", href);
          }
          if (current.document.title) document.title = current.document.title;
        } catch (error) {
          console.warn("[faaaster-annotate] the page's address could not be followed", error);
        }
      };
      sync();
      current.addEventListener("hashchange", sync);
      current.addEventListener("popstate", sync);
      current.document.addEventListener("click", (event) => onFrameClick(event, current), true);
      const back = scrollRef.current;
      scrollRef.current = null;
      // the browser gives the position back on a reload; a theme that scrolls
      // to the top on load does not
      if (back && back.href === current.location.href && back.y > 0 && current.scrollY === 0) {
        current.scrollTo(back.x, back.y);
      }
    };
    frame.addEventListener("load", onLoad);
    // the page may have loaded before this script ran
    const loaded = frameView(frame);
    if (loaded && loaded.document.readyState === "complete") onLoad();
    return () => frame.removeEventListener("load", onLoad);
  }, [frame]);

  useEffect(() => {
    document.body.classList.toggle("fa-shell-sidebar", sidebarOpen);
  }, [sidebarOpen]);

  useEffect(() => {
    if (!agentNotice) return;
    const timer = window.setTimeout(() => setAgentNotice(null), NOTICE_MS);
    return () => window.clearTimeout(timer);
  }, [agentNotice]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (agentPick) setAgentPick(null);
      else if (sidebarOpen) setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [agentPick, sidebarOpen]);

  const narrow = () => window.innerWidth < NARROW;

  // « Show the agent »: the page's widget picks the element or the zone.
  const pick = (kind) => {
    setAgentPick(kind);
    setAgentNotice(null);
    if (kind && narrow()) setSidebarOpen(false);
  };

  // ── what the page's widget reads and calls ──
  const state = useMemo(
    () => ({
      sidebarOpen,
      tab,
      agentPick,
      agent: {
        available: Boolean(site),
        connected: agent.connected,
        identity: agent.identity,
        busy: agent.busy,
      },
    }),
    [sidebarOpen, tab, agentPick, site, agent.connected, agent.identity, agent.busy]
  );
  const stateRef = useRef(state);
  stateRef.current = state;
  const actionsRef = useRef(null);
  actionsRef.current = { agent, pick };
  const listenersRef = useRef(new Set());

  useMemo(() => {
    const toggle = (name) => {
      if (stateRef.current.sidebarOpen && stateRef.current.tab === name) {
        setSidebarOpen(false);
      } else {
        setTab(name);
        setSidebarOpen(true);
      }
    };
    window[SHELL_KEY] = {
      version: SHELL_VERSION,
      getState: () => stateRef.current,
      subscribe(listener) {
        listenersRef.current.add(listener);
        return () => listenersRef.current.delete(listener);
      },
      setPage: (next) => setPage(next),
      toggleTasks: () => toggle("tasks"),
      toggleAgent: () => toggle("agent"),
      openAgent: () => {
        setTab("agent");
        setSidebarOpen(true);
      },
      close: () => setSidebarOpen(false),
      narrow,
      setAgentPick: (kind) => actionsRef.current.pick(kind),
      // the element or the zone, its context and its capture, to the agent
      sendContext(payload) {
        const sent = actionsRef.current.agent.post("context", payload);
        if (!sent) console.warn("[faaaster-annotate] the agent is not reachable");
        setAgentNotice(sent ? t.agentContextSent : t.agentContextFailed);
        return sent;
      },
      writeAnnotation: (request) => actionsRef.current.agent.writeAnnotation(request),
      leave: (href) => {
        window.location.href = href;
      },
    };
  }, []);

  useEffect(() => {
    for (const listener of listenersRef.current) {
      try {
        listener(state);
      } catch (error) {
        // a page that left the frame
        console.warn("[faaaster-annotate] a page did not take the shell's state", error);
        listenersRef.current.delete(listener);
      }
    }
  }, [state]);

  useEffect(() => {
    window.dispatchEvent(new Event(SHELL_READY));
  }, []);

  const pageCall =
    (name) =>
    (...args) => {
      if (page && page[name]) page[name](...args);
    };

  return (
    <div class="fa-root fa-shell">
      {agent.highlight && view && (
        <AgentHighlight target={agent.highlight} onDone={agent.clearHighlight} view={view} />
      )}
      <Sidebar
        open={sidebarOpen}
        tab={tab}
        agentFramed={agent.mode === "frame"}
        agent={
          site ? (
            <AgentPanel
              site={site}
              channel={agent}
              load
              framed
              picking={agentPick}
              onPick={page ? pick : null}
              notice={agentNotice}
            />
          ) : null
        }
        annotations={page ? page.annotations : NO_ANNOTATIONS}
        positions={page ? page.positions : NO_POSITIONS}
        activeId={page ? page.activeId : null}
        identity={page ? page.identity : agent.identity}
        onSelect={pageCall("onSelect")}
        onReply={pageCall("onReply")}
        onStatus={pageCall("onStatus")}
        onEditComment={pageCall("onEditComment")}
        onDeleteComment={pageCall("onDeleteComment")}
        onClose={() => setSidebarOpen(false)}
        pathname={page ? page.pathname : view ? view.location.pathname : window.location.pathname}
        navigate={(href) => {
          const current = frameView(frame);
          if (current) current.location.href = href;
          else window.location.href = href;
        }}
      />
      {!sidebarOpen && !page && site && (
        <button
          type="button"
          class="fa-shell-reopen"
          onClick={() => {
            setTab("agent");
            setSidebarOpen(true);
          }}
        >
          <IconAgent /> {t.agent}
        </button>
      )}
    </div>
  );
}
