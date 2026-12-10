// What an annotation points at, for whoever has to find it again in the
// site's code (a person or an agent): what the element is, what it says,
// where it was, how it looked. Stored in `annotation.meta.context`.
//
// Bounded on purpose: every annotation of an application lives in ONE
// Firestore document (1 MiB for all instances and pages), so a context stays
// around 1 KB. Values are kept whole or left out, never cut in the middle,
// except visible text (prose, not syntax).
//
// Shape (every field optional except `v`):
//   v           1
//   tag, id, classes   the anchor element (pin: the clicked element; zone or
//                      drawing: the smallest element that holds it — the one
//                      the CssSelector names)
//   styles      12 computed styles of that element
//   nearbyText  ~200 chars of visible text (pin: the element's text, or its
//               closest ancestor's; zone/drawing: the text inside the zone)
//   rect        {x,y,w,h} document px — pin: the element; zone/drawing: the zone
//   point       {x,y} document px — pin only: where the click landed
//   scroll      {x,y} — page scroll when annotated
//   dpr         devicePixelRatio
//   elements    zone/drawing only: up to 6 elements under the zone,
//               [{selector, tag, classes, text}]
// The viewport size stays in `meta.viewport` ({w,h}, read since v2).

import { buildSelector, elementAt } from "./anchor.js";

const HOST_ID = "faaaster-annotate-root";
const TEXT_MAX = 200;
const ELEMENT_TEXT_MAX = 80;
const MAX_ELEMENTS = 6;
const MAX_TEXT_NODES = 4000;
const STYLE_KEYS = [
  "color",
  "background-color",
  "font-size",
  "font-weight",
  "font-family",
  "line-height",
  "padding",
  "margin",
  "border",
  "display",
  "width",
  "height",
];

const normalize = (value) => String(value || "").replace(/\s+/g, " ").trim();

// Visible text, shortened on a word boundary.
function shorten(value, max) {
  const text = normalize(value);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut) + "…";
}

const round = (n) => Math.round(n);

function docRect(r) {
  return {
    x: round(r.left + window.scrollX),
    y: round(r.top + window.scrollY),
    w: round(r.width),
    h: round(r.height),
  };
}

// Drops empty values so the stored object stays small (and so the WordPress
// proxy, which decodes JSON to PHP arrays, never turns an empty {} into []).
function compact(object) {
  const out = {};
  for (const [key, value] of Object.entries(object)) {
    if (value == null || value === "") continue;
    if (Array.isArray(value) && !value.length) continue;
    if (typeof value === "object" && !Array.isArray(value) && !Object.keys(value).length) continue;
    out[key] = value;
  }
  return out;
}

function describe(el) {
  const out = { tag: el.tagName.toLowerCase() };
  if (el.id && el.id.length <= 80) out.id = el.id;
  out.classes = Array.from(el.classList)
    .filter((c) => c.length <= 80)
    .slice(0, 10);
  const computed = window.getComputedStyle(el);
  const styles = {};
  for (const key of STYLE_KEYS) {
    const value = computed.getPropertyValue(key).trim();
    if (value && value.length <= 300) styles[key] = value;
  }
  out.styles = styles;
  return out;
}

function label(el) {
  return (
    normalize(el.innerText || el.textContent) ||
    normalize(el.getAttribute("aria-label")) ||
    normalize(el.getAttribute("alt")) ||
    normalize(el.getAttribute("title"))
  );
}

function intersects(a, b) {
  return (
    a.width > 0 &&
    a.height > 0 &&
    a.left < b.left + b.width &&
    b.left < a.right &&
    a.top < b.top + b.height &&
    b.top < a.bottom
  );
}

// Visible text whose boxes cross `rect` (viewport coords), in document order.
function textInRect(rect, root) {
  const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest("#" + HOST_ID)) return NodeFilter.FILTER_REJECT;
      return normalize(node.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    },
  });
  const range = document.createRange();
  let out = "";
  let visited = 0;
  let node;
  while ((node = walker.nextNode()) && visited++ < MAX_TEXT_NODES) {
    range.selectNodeContents(node);
    const hit = Array.from(range.getClientRects()).some((r) => intersects(r, rect));
    if (!hit) continue;
    out += (out ? " " : "") + normalize(node.textContent);
    if (out.length > TEXT_MAX) break;
  }
  range.detach();
  return shorten(out, TEXT_MAX);
}

// Text of the element, or of its closest ancestor with enough of it: a button
// labelled "OK" says little, its card says what it is about. A page-wide
// element (body, html) gives the text around the click instead.
function nearbyText(el, x, y) {
  if (el === document.body || el === document.documentElement) {
    return textInRect({ left: x - 160, top: y - 60, width: 320, height: 120 });
  }
  let node = el;
  for (let depth = 0; node && depth < 4; depth++) {
    if (node === document.body) break;
    const text = label(node);
    if (text.length >= 20 || (depth === 3 && text)) return shorten(text, TEXT_MAX);
    node = node.parentElement;
  }
  return shorten(label(el), TEXT_MAX);
}

function inside(outer, r) {
  return (
    r.left >= outer.left - 4 &&
    r.top >= outer.top - 4 &&
    r.right <= outer.left + outer.width + 4 &&
    r.bottom <= outer.top + outer.height + 4
  );
}

// The elements under a zone: sampled on a 3×3 grid, each one lifted to its
// largest ancestor that still fits in the zone (the card rather than its
// title), without duplicates, in document order.
function elementsInRect(rect) {
  const found = new Set();
  for (const fx of [0.2, 0.5, 0.8]) {
    for (const fy of [0.2, 0.5, 0.8]) {
      const x = rect.left + rect.width * fx;
      const y = rect.top + rect.height * fy;
      if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) continue;
      let el = elementAt(x, y);
      if (!el || el === document.body) continue;
      if (inside(rect, el.getBoundingClientRect())) {
        let parent = el.parentElement;
        while (parent && parent !== document.body && inside(rect, parent.getBoundingClientRect())) {
          el = parent;
          parent = parent.parentElement;
        }
      }
      found.add(el);
    }
  }
  const all = Array.from(found);
  const fits = (el) => inside(rect, el.getBoundingClientRect());
  const list = all.filter((el) => {
    const others = all.filter((other) => other !== el);
    // A container wider than the zone, hit through its padding, says less
    // than the elements it holds that were hit too.
    if (!fits(el) && others.some((other) => el.contains(other))) return false;
    // Already counted through the ancestor it was lifted to.
    return !others.some((other) => other.contains(el) && fits(other));
  });
  list.sort((a, b) =>
    a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
  );
  return list.slice(0, MAX_ELEMENTS).map((el) =>
    compact({
      selector: buildSelector(el),
      tag: el.tagName.toLowerCase(),
      classes: Array.from(el.classList)
        .filter((c) => c.length <= 80)
        .slice(0, 5),
      text: shorten(label(el), ELEMENT_TEXT_MAX),
    })
  );
}

const SELECTOR_MAX = 400;
const SRC_MAX = 300;

// The path of an image file, without origin or query: what a CSS rule can
// target (`img[src*="…"]`) whatever the image's classes.
function imageFile(el) {
  if (el.tagName !== "IMG") return null;
  const attribute = el.getAttribute("src") || "";
  const raw = attribute && !/^data:/i.test(attribute) ? attribute : el.currentSrc || "";
  if (!raw || /^data:/i.test(raw)) return null;
  try {
    const url = new URL(raw, window.location.href);
    const path = url.origin === window.location.origin ? url.pathname : url.origin + url.pathname;
    return path.length <= SRC_MAX ? path : null;
  } catch (e) {
    return null;
  }
}

// How many elements of the page carry the same tag and classes: a rule
// written on those classes reaches all of them.
function sharedBy(el) {
  const classes = Array.from(el.classList).filter((c) => c.length <= 80);
  if (!classes.length) return null;
  try {
    const selector = el.tagName.toLowerCase() + classes.map((c) => "." + CSS.escape(c)).join("");
    return document.querySelectorAll(selector).length;
  } catch (e) {
    return null;
  }
}

// What the agent needs to target the element in a rule, sent with « Show the
// agent » only (not stored with an annotation): a selector that names it
// alone without its classes (lib/anchor.js), the image file, and how many
// elements share its classes.
export function agentTarget(el) {
  if (!el || el === document.body) return {};
  const selector = buildSelector(el);
  const shared = sharedBy(el);
  return compact({
    selector: selector.length <= SELECTOR_MAX ? selector : null,
    src: imageFile(el),
    sharedBy: shared && shared > 1 ? shared : null,
  });
}

function common() {
  return {
    scroll: { x: round(window.scrollX), y: round(window.scrollY) },
    dpr: window.devicePixelRatio || 1,
  };
}

// Pin: `el` was clicked at viewport point (x, y).
export function pinContext(el, x, y) {
  const d = describe(el);
  return compact({
    v: 1,
    ...d,
    styles: compact(d.styles),
    nearbyText: nearbyText(el, x, y),
    rect: docRect(el.getBoundingClientRect()),
    point: { x: round(x + window.scrollX), y: round(y + window.scrollY) },
    ...common(),
  });
}

// Zone or drawing: `rect` in viewport coordinates, `container` the element it
// is anchored to.
export function areaContext(container, rect) {
  const d = describe(container);
  return compact({
    v: 1,
    ...d,
    styles: compact(d.styles),
    nearbyText: textInRect(rect, container),
    rect: docRect(rect),
    elements: elementsInRect(rect),
    ...common(),
  });
}
