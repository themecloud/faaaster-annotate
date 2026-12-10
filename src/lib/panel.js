// The page side of the agent panel (conception du panneau de l'agent sur le
// site, faaaster-doc build/panneau-agent-sur-le-site.md, § 1, § 4 and § 7).
//
// The agent lives in an iframe served by Faaaster (/embed/agent): its
// session, the conversation and the approvals stay there, out of reach of the
// page's scripts. The page part hosts it and talks to it through a closed
// vocabulary, the origin checked on both sides (the iframe's side is
// components/agent/panel/bridge.ts in Next).
//
// page → iframe   context
// iframe → page   ready, connected, disconnected, turn-state, highlight,
//                 preview-css, reload, annotation-saved, close
//
// What the iframe asks of the page has a local effect only: the page sends
// nothing to a server on its own.

import { config } from "../config.js";
import { getCookie } from "./cookies.js";

export const PANEL_SOURCE = "faaaster-agent-panel";
export const PANEL_VERSION = 1;

// The marker: set once the iframe holds a session on this site, removed when
// it closes. It holds nothing; it only says to show the Agent tab (§ 1,
// « Entrée par le tableau de bord »). Refreshed at each connection.
export const MARKER = "fa_panel";
const MARKER_DAYS = 30;

// The iframe's own bounds (bridge.ts).
export const CAPTURE_MAX_CHARS = 4 * 1024 * 1024;
const PREVIEW_CSS_MAX_CHARS = 20000;
const SELECTOR_MAX_CHARS = 1000;
const REQUEST_ID = /^[A-Za-z0-9_-]{1,64}$/;

const PANEL_TYPES = new Set([
  "ready",
  "connected",
  "disconnected",
  "turn-state",
  "highlight",
  "preview-css",
  "reload",
  "annotation-saved",
  "close",
]);

function plainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/**
 * The site and the agent's origin, from the plugin's config; null when the
 * plugin gives no site or no valid host.
 */
export function panelSite() {
  const agent = config.agent;
  if (!agent || !agent.applicationId || !agent.instanceName || !agent.host) {
    return null;
  }
  let origin;
  try {
    const url = new URL(agent.host);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    origin = url.origin;
  } catch (error) {
    console.warn("[faaaster-annotate] agent host invalid", error);
    return null;
  }
  return {
    origin,
    applicationId: String(agent.applicationId),
    instanceName: String(agent.instanceName),
  };
}

/**
 * The dashboard's « Ouvrir sur le site » adds ?fa_panel=1 to the page: the
 * plugin then serves the shell, which shows the page in a frame beside the
 * sidebar (lib/shell.js). ?fa_panel=page opens the panel in the page itself,
 * where the page cannot be framed.
 */
export function openedFromDashboard() {
  const value = new URLSearchParams(window.location.search).get(MARKER);
  return value === "1" || value === INLINE;
}

/** The value of ?fa_panel= that keeps the panel in the page, without a shell. */
export const INLINE = "page";

/**
 * The Agent tab shows only with the marker or ?fa_panel=1, never with a
 * link to connect: one enters by the dashboard (question 15).
 */
export function panelRequested() {
  return openedFromDashboard() || getCookie(MARKER) !== undefined;
}

function markerCookie(value, maxAge) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    MARKER + "=" + value + "; path=/; max-age=" + maxAge + "; SameSite=Lax" + secure;
}

export function setMarker() {
  markerCookie("1", MARKER_DAYS * 24 * 60 * 60);
}

export function clearMarker() {
  if (getCookie(MARKER) === undefined) return;
  markerCookie("", 0);
}

/**
 * `close`: the sidebar draws no header over the frame, so the frame draws the
 * close button and asks the page to close the sidebar (`close`).
 * `page=frame`: the page is in the shell's frame, so a reload keeps the panel
 * open: the agent asks for it on its own once a change is written (`reload`).
 */
export function embedUrl(site, options = {}) {
  const query = new URLSearchParams({
    applicationId: site.applicationId,
    instanceName: site.instanceName,
    close: "1",
  });
  if (options.framed) query.set("page", "frame");
  return site.origin + "/embed/agent?" + query.toString();
}

/** The envelope the page posts to the iframe. */
export function pageMessage(type, payload) {
  return { source: PANEL_SOURCE, version: PANEL_VERSION, type, payload };
}

function finite(value) {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * The message the iframe sent, or null: another window, another origin,
 * another source or version, a type outside the vocabulary, a malformed
 * payload. `sources`: the iframe's window and the detached window (S3).
 */
export function readPanelMessage(event, expected) {
  if (event.origin !== expected.origin) return null;
  if (!event.source || !expected.sources.includes(event.source)) return null;
  const data = event.data;
  if (
    !plainObject(data) ||
    data.source !== PANEL_SOURCE ||
    data.version !== PANEL_VERSION ||
    !PANEL_TYPES.has(data.type) ||
    !plainObject(data.payload)
  ) {
    return null;
  }
  const payload = data.payload;
  switch (data.type) {
    case "turn-state":
      return typeof payload.busy === "boolean"
        ? { type: data.type, payload: { busy: payload.busy } }
        : null;
    case "highlight": {
      const selector =
        typeof payload.selector === "string" &&
        payload.selector &&
        payload.selector.length <= SELECTOR_MAX_CHARS
          ? payload.selector
          : null;
      const r = payload.rect;
      const rect =
        plainObject(r) &&
        finite(r.x) &&
        finite(r.y) &&
        finite(r.width) &&
        finite(r.height) &&
        r.width > 0 &&
        r.height > 0
          ? { x: r.x, y: r.y, width: r.width, height: r.height }
          : null;
      return selector || rect ? { type: data.type, payload: { selector, rect } } : null;
    }
    case "preview-css":
      return typeof payload.css === "string" && payload.css.length <= PREVIEW_CSS_MAX_CHARS
        ? { type: data.type, payload: { css: payload.css } }
        : null;
    case "reload":
      // "css": only the Faaaster stylesheet changed; anything else reloads
      return { type: data.type, payload: { scope: payload.scope === "css" ? "css" : "page" } };
    case "connected": {
      // the member's verified identity, which signs their notes
      const i = payload.identity;
      const identity =
        plainObject(i) &&
        typeof i.name === "string" &&
        i.name &&
        i.name.length <= 200 &&
        typeof i.email === "string" &&
        i.email &&
        i.email.length <= 320
          ? { name: i.name, email: i.email }
          : null;
      return { type: data.type, payload: { identity } };
    }
    case "annotation-saved":
      return typeof payload.requestId === "string" &&
        REQUEST_ID.test(payload.requestId) &&
        typeof payload.ok === "boolean"
        ? {
            type: data.type,
            payload: {
              requestId: payload.requestId,
              ok: payload.ok,
              number: finite(payload.number) ? payload.number : null,
              error:
                typeof payload.error === "string" && payload.error.length <= 200
                  ? payload.error
                  : null,
            },
          }
        : null;
    default:
      return { type: data.type, payload: {} };
  }
}

/**
 * What the agent points at: an element of the page (never the widget), or a
 * rectangle in document coordinates (CSS px from the page's top left, like
 * `context.rect`).
 */
export function highlightTarget(payload, doc = document) {
  if (payload.selector) {
    try {
      const el = doc.querySelector(payload.selector);
      if (el && !el.closest("#faaaster-annotate-root")) return { el };
    } catch (error) {
      console.warn("[faaaster-annotate] agent highlight selector refused", error);
    }
  }
  if (payload.rect) return { rect: payload.rect };
  return null;
}

const PREVIEW_ID = "faaaster-agent-preview-css";

/**
 * A CSS rule the agent has the client try in this page only (§ 10): nothing
 * is written on the server. An empty rule removes the trial.
 */
export function previewCss(css, doc = document) {
  let style = doc.getElementById(PREVIEW_ID);
  if (!css) {
    if (style) style.remove();
    return;
  }
  if (!style) {
    style = doc.createElement("style");
    style.id = PREVIEW_ID;
    doc.head.appendChild(style);
  }
  style.textContent = css;
}

export function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error || new Error("read failed"));
    reader.readAsDataURL(blob);
  });
}

// nodeType, not instanceof: the shell reads the clicks of the page in its
// frame, whose elements come from another window
export function linkOf(event) {
  for (const node of event.composedPath()) {
    if (node && node.nodeType === 1 && node.matches("a[href], area[href]")) return node;
  }
  return null;
}

/**
 * N1: while the agent answers, leaving the page would cut its answer (the
 * iframe goes with the page). The page warns first: before the page unloads,
 * and on a link that leaves the page. Returns the function that lifts it.
 */
export function guardNavigation(message) {
  let leaving = false;
  let resetTimer = 0;
  const onBeforeUnload = (event) => {
    if (leaving) return;
    event.preventDefault();
    event.returnValue = "";
  };
  const onClick = (event) => {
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
      url = new URL(link.getAttribute("href"), document.baseURI);
    } catch (error) {
      return;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return;
    const here = window.location;
    if (
      url.origin === here.origin &&
      url.pathname === here.pathname &&
      url.search === here.search &&
      url.hash
    ) {
      return; // an anchor of this page
    }
    if (window.confirm(message)) {
      // the page's unload will not ask again; a link handled by the site
      // without leaving the page lifts this after a moment
      leaving = true;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        leaving = false;
      }, 1000);
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  window.addEventListener("beforeunload", onBeforeUnload);
  document.addEventListener("click", onClick, true);
  return () => {
    window.clearTimeout(resetTimer);
    window.removeEventListener("beforeunload", onBeforeUnload);
    document.removeEventListener("click", onClick, true);
  };
}
