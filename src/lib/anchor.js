// Element anchoring: build a robust CSS selector for a clicked element and
// resolve it back to a viewport position later (including across reloads and
// moderate DOM changes).

const HOST_ID = "faaaster-annotate-root";

function cssEscape(value) {
  return window.CSS && CSS.escape
    ? CSS.escape(value)
    : value.replace(/([^a-zA-Z0-9_-])/g, "\\$1");
}

function isUniqueId(id) {
  try {
    return document.querySelectorAll("#" + cssEscape(id)).length === 1;
  } catch (e) {
    return false;
  }
}

// Looks auto-generated (react ids, ember ids, random hashes…) → unstable.
function isStableId(id) {
  if (!id || id.length > 64) return false;
  if (/\d{4,}/.test(id)) return false;
  if (/^(ember|react|radix|aria)-/.test(id)) return false;
  // a long hexadecimal run mixing digits and letters: a hash, or a uniqid()
  // the theme renders anew on every page (Salient's `fws_6b1a85427ded2`)
  const runs = id.match(/[0-9a-f]{8,}/gi) || [];
  if (runs.some((run) => /\d/.test(run) && /[a-f]/i.test(run))) return false;
  return true;
}

function segment(el) {
  const tag = el.tagName.toLowerCase();
  const parent = el.parentElement;
  if (!parent) return tag;
  const siblings = Array.from(parent.children).filter(
    (c) => c.tagName === el.tagName
  );
  if (siblings.length === 1) return tag;
  return `${tag}:nth-of-type(${siblings.indexOf(el) + 1})`;
}

export function buildSelector(el) {
  const parts = [];
  let node = el;
  while (node && node.nodeType === Node.ELEMENT_NODE && node !== document.documentElement) {
    if (node.id && isStableId(node.id) && isUniqueId(node.id)) {
      parts.unshift("#" + cssEscape(node.id));
      return parts.join(" > ");
    }
    if (node === document.body) {
      parts.unshift("body");
      return parts.join(" > ");
    }
    parts.unshift(segment(node));
    node = node.parentElement;
  }
  parts.unshift("html");
  return parts.join(" > ");
}

export function hasFixedAncestor(el) {
  let node = el;
  while (node && node.nodeType === Node.ELEMENT_NODE) {
    const position = window.getComputedStyle(node).position;
    if (position === "fixed" || position === "sticky") return true;
    node = node.parentElement;
  }
  return false;
}

// Short, single-line text fingerprint of an element, used as a re-anchoring
// fallback (findByText) when the CSS selector breaks. Prefers visible text,
// then accessible labels (icon-only buttons). Capped short so it tends to live
// in a single text node (what findByText matches against).
function elementText(el) {
  const raw =
    (el.innerText || el.textContent || "").trim() ||
    el.getAttribute("aria-label") ||
    el.getAttribute("alt") ||
    el.getAttribute("title") ||
    "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 80);
}

// Build the anchor for a click at viewport coords (x, y) on element el.
export function buildAnchor(el, x, y) {
  const rect = el.getBoundingClientRect();
  return {
    kind: "pin",
    selector: buildSelector(el),
    relX: rect.width ? (x - rect.left) / rect.width : 0.5,
    relY: rect.height ? (y - rect.top) / rect.height : 0.5,
    fixed: hasFixedAncestor(el),
    text: elementText(el),
  };
}

// Topmost page element under a viewport point, ignoring our own widget.
export function elementAt(x, y) {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.id === HOST_ID || el.closest("#" + HOST_ID)) continue;
    if (el === document.documentElement) continue;
    return el;
  }
  return null;
}

function contains(outer, inner) {
  return (
    outer.left <= inner.left + 1 &&
    outer.top <= inner.top + 1 &&
    outer.right >= inner.left + inner.width - 1 &&
    outer.bottom >= inner.top + inner.height - 1
  );
}

// Smallest page element whose box holds the whole viewport rect: the zone
// then follows that element when the page reflows (responsive, content
// above it changing height). Falls back to <body>, then <html>.
export function containerOf(rect, hint) {
  const inside = (x, y) => x >= 0 && y >= 0 && x < window.innerWidth && y < window.innerHeight;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let el = inside(cx, cy) ? elementAt(cx, cy) : null;
  if (!el && hint && inside(hint.x, hint.y)) el = elementAt(hint.x, hint.y);
  while (el && el !== document.documentElement) {
    if (contains(el.getBoundingClientRect(), rect)) return el;
    el = el.parentElement;
  }
  if (document.body && contains(document.body.getBoundingClientRect(), rect)) {
    return document.body;
  }
  return document.documentElement;
}

const clamp01 = (value) => Math.max(0, Math.min(1, value));

// Anchor of a rectangle (region, or the box of a drawing) given in viewport
// coordinates: its container + the rect as fractions of the container's box.
// `hint` (optional viewport point) helps find the container when the rect's
// center is off screen.
export function buildAreaAnchor(rect, kind, hint) {
  const el = containerOf(rect, hint);
  const box = el.getBoundingClientRect();
  const frag = {
    x: box.width ? clamp01((rect.left - box.left) / box.width) : 0,
    y: box.height ? clamp01((rect.top - box.top) / box.height) : 0,
    w: box.width ? clamp01(rect.width / box.width) : 1,
    h: box.height ? clamp01(rect.height / box.height) : 1,
  };
  const generic = el === document.body || el === document.documentElement;
  return {
    kind,
    el,
    selector: buildSelector(el),
    frag,
    fixed: hasFixedAncestor(el),
    // A page-wide container's text says nothing about the zone and would
    // re-anchor it anywhere: no text fallback for those.
    text: generic ? "" : elementText(el),
  };
}

// "xywh=percent:x,y,w,h" — fractions (0..1) of the anchor element's box, the
// convention of v1/v2 pins (w = h = 0 for a pin). Readers that only know pins
// take the first two numbers: an older widget shows a zone's pin at its
// top-left corner.
function parseFragment(value) {
  const match = /percent:([\d.]+),([\d.]+)(?:,([\d.]+),([\d.]+))?/.exec(value || "");
  if (!match) return null;
  return {
    relX: parseFloat(match[1]),
    relY: parseFloat(match[2]),
    relW: match[3] ? parseFloat(match[3]) : 0,
    relH: match[4] ? parseFloat(match[4]) : 0,
  };
}

// region | drawing | pin (v1 annotations, pins and dashboard tasks).
export function kindOf(annotation) {
  const kind = annotation && annotation.meta && annotation.meta.kind;
  if (kind === "region" || kind === "drawing") return kind;
  return "pin";
}

function selectorsOf(annotation) {
  const target = annotation.target || {};
  const sel = target.selector;
  if (!sel) return [];
  return Array.isArray(sel) ? sel : [sel];
}

function findByText(quote) {
  // Compare on whitespace-normalized text both sides, so a stored single-line
  // quote still matches live text that wraps / has irregular spacing.
  const needle = (quote || "").replace(/\s+/g, " ").trim();
  if (!needle) return null;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.parentElement && node.parentElement.closest("#" + HOST_ID)) {
        return NodeFilter.FILTER_REJECT;
      }
      return (node.textContent || "").replace(/\s+/g, " ").includes(needle)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    },
  });
  const node = walker.nextNode();
  return node ? node.parentElement : null;
}

// Resolve an annotation to { el, relX, relY, fixed, legacy } or null when the
// anchor can't be found anymore (annotation stays listed in the sidebar).
export function resolveAnchor(annotation) {
  const selectors = selectorsOf(annotation);

  const css = selectors.find((s) => s.type === "CssSelector");
  const fragment = selectors.find((s) => s.type === "FragmentSelector");
  if (css && fragment) {
    const rel = parseFragment(fragment.value);
    let el = null;
    try {
      el = document.querySelector(css.value);
    } catch (e) {
      el = null;
    }
    if (el && rel) {
      return { el, ...rel, fixed: hasFixedAncestor(el), legacy: false };
    }
  }

  // Fallback by text quote — for v1 (recogito) annotations AND for new pins
  // whose CSS selector no longer resolves (DOM changed). Reuse the pin's
  // recorded relative position when we have it, so the re-anchored pin lands at
  // the right spot in the matched element rather than dead-center.
  const quote = selectors.find((s) => s.type === "TextQuoteSelector");
  if (quote && quote.exact) {
    const el = findByText(quote.exact.trim());
    if (el) {
      const rel = fragment ? parseFragment(fragment.value) : null;
      return {
        el,
        relX: rel ? rel.relX : 0.5,
        relY: rel ? rel.relY : 0.5,
        relW: rel ? rel.relW : 0,
        relH: rel ? rel.relH : 0,
        fixed: hasFixedAncestor(el),
        legacy: true,
      };
    }
  }

  return null;
}

// Viewport box of a resolved zone/drawing anchor (null for a pin).
export function anchorBox(resolved) {
  if (!resolved.relW && !resolved.relH) return null;
  const rect = resolved.el.getBoundingClientRect();
  if (!rect.width && !rect.height) return null;
  return {
    left: rect.left + rect.width * resolved.relX,
    top: rect.top + rect.height * resolved.relY,
    width: rect.width * resolved.relW,
    height: rect.height * resolved.relH,
  };
}

// Viewport position of a resolved anchor: the pin's point, or the top-right
// corner of a zone/drawing (where its numbered pin sits).
export function anchorPoint(resolved) {
  const rect = resolved.el.getBoundingClientRect();
  if (!rect.width && !rect.height) return null;
  const box = anchorBox(resolved);
  if (box) return { x: box.left + box.width, y: box.top, box };
  return {
    x: rect.left + rect.width * resolved.relX,
    y: rect.top + rect.height * resolved.relY,
  };
}
