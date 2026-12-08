// Faithful picture of one area of the page, for annotation captures.
//
// Adapted from WordPress Studio (Automattic),
// apps/ui/src/hosted-preview/render-document.ts.
// SPDX-License-Identifier: GPL-2.0-or-later
//
// html-to-image 1.11 puts a frame's body in place of the frame: twice (its
// clone of the body gets the body's children again), from the top of the
// frame's document whatever its scroll. So the frames' content is left out of
// the page's clone, each frame's visible part is drawn on its own, and the
// picture takes the frame's place in the clone.
//
// The clone is the whole document, laid out in two boxes that stand for the
// initial containing block, at the top of the document, and for the viewport,
// where the page is scrolled to: elements positioned against them land where
// the page shows them (a fixed header stays at the top of what the user saw,
// not at the top of the document). Style sheets are left out: html-to-image
// inlines the computed styles, and a sheet's `!important` would override them.

import { toSvg } from "html-to-image";

const SVG_DATA_URL = "data:image/svg+xml;charset=utf-8,";
const XHTML = "http://www.w3.org/1999/xhtml";
// Frames nested deeper stay empty in the picture.
const MAX_FRAME_DEPTH = 3;
// Scripts, and the style sheets: their rules are already inlined by html-to-image.
const LEFT_OUT = new Set(["HEAD", "SCRIPT", "STYLE", "LINK"]);
// Elements whose own content or source sizes them: their height stays as html-to-image set it.
const SIZED_BY_CONTENT = new Set([
  "IMG",
  "IFRAME",
  "VIDEO",
  "CANVAS",
  "SVG",
  "OBJECT",
  "EMBED",
  "INPUT",
  "TEXTAREA",
  "SELECT",
]);
const CSS_URL = /url\(\s*(["']?)([^"')]+)\1\s*\)/g;

/**
 * Draws `area` (document coordinates, CSS px) of `doc` on a canvas at
 * `pixelRatio`. `exclude(element)` leaves elements out, in the page and in
 * its frames.
 */
export async function renderArea(doc, area, pixelRatio, { exclude, depth = 0 } = {}) {
  const view = doc.defaultView;
  const { body, documentElement } = doc;
  if (!view || !body) throw new Error("The annotated page is unavailable.");
  const keep = (node) => {
    // A frame's content is drawn on its own.
    if (node.ownerDocument !== doc) return false;
    if (node.nodeType !== Node.ELEMENT_NODE) return true;
    const element = node;
    return !(
      LEFT_OUT.has(element.tagName) ||
      // The <img> is drawn from its own source: the picture does not load the others.
      (element.tagName === "SOURCE" &&
        element.parentElement &&
        element.parentElement.tagName === "PICTURE") ||
      (exclude && exclude(element))
    );
  };
  const frames = framesInCloneOrder(documentElement, keep);
  const pictures = await Promise.all(
    frames.map((frame) =>
      depth < MAX_FRAME_DEPTH
        ? drawFrame(frame, area, pixelRatio, { exclude, depth: depth + 1 })
        : null
    )
  );
  const opaque = [body, documentElement]
    .map((element) => view.getComputedStyle(element).backgroundColor)
    .find(isOpaque);
  const backgroundColor = opaque || (depth ? undefined : "#ffffff");
  const svg = await toSvg(documentElement, {
    width: area.width,
    height: area.height,
    backgroundColor,
    filter: keep,
    // html-to-image only finds the fonts of the document it runs in.
    fontEmbedCSS: depth ? await fontFaceCSS(doc) : undefined,
    // The root's overflow belongs to the viewport, which shows the whole page.
    style: { overflow: "visible" },
  });
  const picture = rebuildSvg(svg, {
    viewport: {
      left: view.scrollX - area.left,
      top: view.scrollY - area.top,
      width: documentElement.clientWidth,
      height: documentElement.clientHeight,
    },
    scroll: { left: view.scrollX, top: view.scrollY },
    // The body's overflow went to the viewport too, unless the root has its own.
    bodyOverflowLifted: view.getComputedStyle(documentElement).overflow === "visible",
    live: documentElement,
    keep,
    frames,
    pictures,
  });
  return drawPicture(picture, area, pixelRatio, backgroundColor);
}

// The same-origin frames html-to-image meets as it clones `root`, in that
// order: it walks shadow roots and a slot's assigned nodes, and never goes
// into SVG or video elements.
function framesInCloneOrder(root, keep) {
  const frames = [];
  const visit = (node, isRoot) => {
    if ((!isRoot && !keep(node)) || node.nodeType !== Node.ELEMENT_NODE) return;
    const element = node;
    const tag = element.tagName.toUpperCase();
    if (tag === "IFRAME") {
      let reachable = false;
      try {
        reachable = !!(element.contentDocument && element.contentDocument.body);
      } catch (e) {
        reachable = false;
      }
      if (reachable) frames.push(element);
      return;
    }
    if (tag === "SVG" || tag === "VIDEO") return;
    for (const child of clonedChildren(element)) visit(child, false);
  };
  visit(root, true);
  return frames;
}

// The children html-to-image clones: a slot's assigned nodes, a shadow root's children.
function clonedChildren(element) {
  return Array.from(
    element.tagName.toUpperCase() === "SLOT" && "assignedNodes" in element
      ? element.assignedNodes()
      : (element.shadowRoot || element).childNodes
  );
}

// html-to-image sets every element's height to its height in the page, which
// keeps a last child's margin from collapsing through its parent's bottom. An
// element the page sizes to its content gets that back. Typed OM gives the
// computed `auto`, where getComputedStyle gives the used height (engines
// without Typed OM keep html-to-image's heights).
function restoreAutoHeights(live, clone, keep) {
  if (SIZED_BY_CONTENT.has(live.tagName.toUpperCase())) return;
  const map = live.computedStyleMap ? live.computedStyleMap() : null;
  if (map && String(map.get("height")) === "auto") {
    addStyle(clone, "height: auto; block-size: auto;");
  }
  const liveChildren = clonedChildren(live).filter(
    (node) => node.nodeType === Node.ELEMENT_NODE && keep(node)
  );
  // html-to-image adds <style> elements for pseudo-elements; the page's own are left out.
  const cloneChildren = Array.from(clone.children).filter(
    (element) => !(element.namespaceURI === XHTML && element.localName === "style")
  );
  if (liveChildren.length !== cloneChildren.length) return;
  liveChildren.forEach((child, index) => restoreAutoHeights(child, cloneChildren[index], keep));
}

function addStyle(element, style) {
  element.setAttribute("style", (element.getAttribute("style") || "") + "; " + style);
}

// Where the frame's viewport shows in its parent's document, and its size in
// the frame's own pixels: they differ for a scaled frame.
function frameViewport(frame) {
  const view = frame.ownerDocument.defaultView;
  if (!view || !frame.offsetWidth || !frame.offsetHeight) return null;
  const style = view.getComputedStyle(frame);
  const padding = (side) => parseFloat(style.getPropertyValue("padding-" + side)) || 0;
  const width = frame.clientWidth - padding("left") - padding("right");
  const height = frame.clientHeight - padding("top") - padding("bottom");
  if (width <= 0 || height <= 0) return null;
  const rect = frame.getBoundingClientRect();
  const scale = rect.width / frame.offsetWidth;
  return {
    width,
    height,
    scale,
    box: {
      left: rect.left + view.scrollX + (frame.clientLeft + padding("left")) * scale,
      top: rect.top + view.scrollY + (frame.clientTop + padding("top")) * scale,
      width: width * scale,
      height: height * scale,
    },
  };
}

// Lays html-to-image's clone of the document out in the boxes that stand for
// the initial containing block and the viewport, and puts each frame's picture
// in place of the frame. html-to-image clones a same-origin frame as the
// frame's <body>, so the bodies after the page's own stand for `frames`, in
// the same order. A frame without a picture stays an empty box.
function rebuildSvg(svg, { viewport, scroll, bodyOverflowLifted, live, keep, frames, pictures }) {
  const markup = svg.startsWith(SVG_DATA_URL)
    ? new DOMParser().parseFromString(
        decodeURIComponent(svg.slice(SVG_DATA_URL.length)),
        "image/svg+xml"
      )
    : null;
  const page = markup ? markup.getElementsByTagNameNS(XHTML, "html")[0] : null;
  if (!markup || !page || markup.getElementsByTagName("parsererror").length) {
    throw new Error("The annotation screenshot could not be drawn.");
  }
  restoreAutoHeights(live, page, keep);
  const [body, ...placeholders] = Array.from(markup.getElementsByTagNameNS(XHTML, "body"));
  if (body && bodyOverflowLifted) addStyle(body, "overflow: visible;");
  if (placeholders.length === frames.length) {
    placeholders.forEach((placeholder, index) => {
      const picture = pictures[index];
      if (!picture) return;
      const image = markup.createElementNS(XHTML, "img");
      image.setAttribute("src", picture);
      image.setAttribute("style", placeholder.getAttribute("style") || "");
      // html-to-image lays an inline frame out as a block; an image is laid out like the frame.
      const frame = frames[index];
      const frameView = frame.ownerDocument.defaultView;
      if (frameView && frameView.getComputedStyle(frame).display === "inline") {
        addStyle(image, "display: inline;");
      }
      placeholder.replaceWith(image);
    });
  } else {
    console.warn("[faaaster-annotate] frames could not be placed in the capture");
  }
  const box = (style) => {
    const element = markup.createElementNS(XHTML, "div");
    element.setAttribute("style", style);
    return element;
  };
  const size = "width: " + viewport.width + "px; height: " + viewport.height + "px;";
  // Positioned, it holds the absolute elements; it is a formatting context of
  // its own, so that the root's margin stays inside it.
  const initial = box(
    size +
      " display: flow-root; position: relative; left: " +
      -scroll.left +
      "px; top: " +
      -scroll.top +
      "px;"
  );
  // Transformed, it holds the fixed elements.
  const view = box(
    size + " transform: translate(" + viewport.left + "px, " + viewport.top + "px);"
  );
  page.replaceWith(view);
  initial.append(page);
  view.append(initial);
  return SVG_DATA_URL + encodeURIComponent(new XMLSerializer().serializeToString(markup));
}

async function drawFrame(frame, area, pixelRatio, options) {
  let doc = null;
  try {
    doc = frame.contentDocument;
  } catch (e) {
    doc = null;
  }
  const viewport = frameViewport(frame);
  if (!doc || !doc.defaultView || !viewport || !overlaps(viewport.box, area)) return null;
  try {
    const { scrollX, scrollY } = doc.defaultView;
    const canvas = await renderArea(
      doc,
      { left: scrollX, top: scrollY, width: viewport.width, height: viewport.height },
      pixelRatio * viewport.scale,
      options
    );
    return canvas.toDataURL("image/png");
  } catch (error) {
    console.warn("[faaaster-annotate] a frame could not be drawn in the capture", error);
    return null;
  }
}

async function drawPicture(svg, area, pixelRatio, backgroundColor) {
  const picture = new Image();
  picture.decoding = "async";
  picture.src = svg;
  await picture.decode();
  // As html-to-image does: the images in the SVG may not be painted before the next frame.
  await new Promise((resolve) => requestAnimationFrame(resolve));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(area.width * pixelRatio));
  canvas.height = Math.max(1, Math.round(area.height * pixelRatio));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("The annotation screenshot is unavailable.");
  if (backgroundColor) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(picture, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// The @font-face rules of the fonts `doc` shows, their files inlined.
async function fontFaceCSS(doc) {
  const shown = new Set();
  doc.fonts.forEach((face) => {
    if (face.status === "loaded") shown.add(fontFamily(face.family));
  });
  const rules = [];
  const collect = (list) => {
    for (const rule of Array.from(list || [])) {
      const kind = rule.constructor.name;
      if (kind === "CSSFontFaceRule") {
        if (shown.has(fontFamily(rule.style.getPropertyValue("font-family")))) rules.push(rule);
      } else if (kind === "CSSImportRule") {
        collect(rule.styleSheet && rule.styleSheet.cssRules);
      } else if ("cssRules" in rule) {
        collect(rule.cssRules);
      }
    }
  };
  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      collect(sheet.cssRules);
    } catch (e) {
      // Another origin's style sheet, without CORS: its rules are hidden.
    }
  }
  const texts = await Promise.all(
    rules.map((rule) =>
      inlineURLs(rule.cssText, (rule.parentStyleSheet && rule.parentStyleSheet.href) || doc.baseURI)
    )
  );
  return texts.join("\n");
}

async function inlineURLs(css, base) {
  const urls = Array.from(css.matchAll(CSS_URL), (match) => match[2]).filter(
    (url) => !url.startsWith("data:")
  );
  const inlined = new Map(
    await Promise.all(
      urls.map(async (url) => {
        try {
          return [url, await dataURL(new URL(url, base).href)];
        } catch (error) {
          console.warn("[faaaster-annotate] a font could not be loaded", url, error);
          return [url, null];
        }
      })
    )
  );
  return css.replace(CSS_URL, (match, _quote, url) => {
    const data = inlined.get(url);
    return data ? 'url("' + data + '")' : match;
  });
}

async function dataURL(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.status + " " + response.statusText);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function fontFamily(family) {
  return family.replace(/["']/g, "").trim().toLowerCase();
}

function isOpaque(color) {
  return !!color && color !== "transparent" && !/,\s*0\)$/.test(color);
}

function overlaps(a, b) {
  return (
    a.left < b.left + b.width &&
    b.left < a.left + a.width &&
    a.top < b.top + b.height &&
    b.top < a.top + a.height
  );
}
