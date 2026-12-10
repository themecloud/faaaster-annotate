// The page in a frame (conception du panneau de l'agent sur le site, § 4,
// « Navigation », N3). With the agent's panel open, the top document is a
// shell that the plugin serves for ?fa_panel=1 (faaaster-annotate.php): the
// sidebar on the right, the site's page in a frame of the same origin on the
// left. Reloading the page or going to another page of the site reloads the
// frame only: the agent's iframe, its conversation and a turn in progress
// stay.
//
// The widget runs twice: the shell (src/shell.jsx) holds the sidebar and the
// agent's channel; the page's widget, in the frame (src/app.jsx), keeps the
// toolbar, the pins and the inspector, and gives the shell what the sidebar
// lists. Both are on the site's origin: they call each other directly
// through the object the shell puts on its window.

import { MARKER } from "./panel.js";

export const SHELL_KEY = "__faaasterShell";
export const SHELL_VERSION = 1;
export const FRAME_ID = "faaaster-shell-page";

/** The shell's address for a page: the page's own, with the marker. */
export function shellUrl(href) {
  const url = new URL(href);
  url.searchParams.set(MARKER, "1");
  return url.href;
}

/** The page's own address: what the frame loads. */
export function pageUrl(href) {
  const url = new URL(href);
  url.searchParams.delete(MARKER);
  return url.href;
}

/**
 * Pages the frame does not open: another site, and WordPress's admin and
 * login. The block editor isolates itself from the documents around it
 * (WordPress 7.1, Document-Isolation-Policy), so the shell could no longer
 * reach it: those open in the whole window.
 */
export function leavesFrame(url, origin) {
  if (url.origin !== origin) return true;
  return /\/wp-admin(\/|$)|\/wp-login\.php$/.test(url.pathname);
}

// wp_enqueue_style's handle (faaaster-retouches) and its suffix
const RETOUCHES_ID = "faaaster-retouches-css";

/**
 * The Faaaster stylesheet (wp-content/faaaster/retouches.css, § 10) at its
 * latest version, without reloading the page: the new sheet comes in, then
 * the old one goes, so the page never shows without it.
 */
export function swapRetouches(doc, href) {
  const fresh = new URL(href, doc.baseURI);
  fresh.searchParams.set("ver", Date.now().toString(36));
  const old = doc.getElementById(RETOUCHES_ID);
  const link = doc.createElement("link");
  link.rel = "stylesheet";
  link.href = fresh.href;
  link.addEventListener("load", () => {
    if (old) old.remove();
    link.id = RETOUCHES_ID;
  });
  link.addEventListener("error", () => {
    console.warn("[faaaster-annotate] the Faaaster stylesheet did not load", { href: fresh.href });
    link.remove();
  });
  if (old && old.parentNode) old.parentNode.insertBefore(link, old.nextSibling);
  else doc.head.appendChild(link);
}

// The event the shell sends on its window once its object is there: a page
// of the frame that runs before it waits for it.
export const SHELL_READY = "faaaster-shell-ready";

/**
 * Below the shell, this page's frame: the shell's window, and its object
 * once it is there. Null anywhere else (a page builder's preview, another
 * site's frame): the widget runs in the window above, or not at all.
 */
export function shellAbove() {
  if (window === window.top || window.parent !== window.top) return null;
  try {
    const parent = window.parent;
    if (!parent.appConfig || parent.appConfig.shell !== true) return null;
    const shell = parent[SHELL_KEY];
    return {
      window: parent,
      shell: shell && shell.version === SHELL_VERSION ? shell : null,
    };
  } catch (error) {
    // a page of another origin frames this one
    console.warn("[faaaster-annotate] framed by another origin, the widget stays off", error);
    return null;
  }
}
