// Screenshot taken when an annotation is created, so the feedback keeps its
// visual context even if the page layout changes later.
//
// One renderer for every kind (render-area.js: html-to-image through an SVG
// foreignObject, the clone laid out where the page shows it, frames drawn on
// their own):
//  - pin: what the user sees (the viewport), ~800 px wide, the pin drawn on it;
//  - region: the selected rectangle alone, up to 1200 px on its longest side;
//  - drawing: the drawing's box (strokes + margin), the strokes drawn on it.
// Encoded as WebP (JPEG fallback for engines that can't encode WebP). Best
// effort: cross-origin images without CORS are simply missing from the render.

import { renderArea } from "./render-area.js";
import { pathData } from "./geometry.js";

const HOST_ID = "faaaster-annotate-root";
const VIEWPORT_WIDTH = 800;
const AREA_MAX = 1200;
const QUALITY = 0.7;
const TIMEOUT_MS = 15000;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("capture timeout")), ms)),
  ]);
}

function encode(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob && blob.type === "image/webp") return resolve(blob);
        // Engine ignored the WebP hint (e.g. older Safari) → JPEG.
        canvas.toBlob(
          (jpeg) => (jpeg ? resolve(jpeg) : reject(new Error("encode failed"))),
          "image/jpeg",
          QUALITY
        );
      },
      "image/webp",
      QUALITY
    );
  });
}

// Pin marker (the widget itself is left out of the render, so the real pin
// isn't there — we add it). A white-ringed dot over a soft halo, visible on
// any background. `px/py` are canvas pixels.
function drawPin(ctx, px, py) {
  const r = Math.max(9, ctx.canvas.width * 0.014);
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, r + 2, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px, py, r, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px, py, r - Math.max(2, r * 0.3), 0, Math.PI * 2);
  ctx.fillStyle = "#f43f5e"; // statut « Nouveau » (cohérent avec un pin frais)
  ctx.fill();
  ctx.restore();
}

function drawStrokes(ctx, area, scale, drawing) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(-area.left, -area.top);
  ctx.strokeStyle = drawing.color;
  ctx.lineWidth = drawing.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of drawing.strokes) ctx.stroke(new Path2D(pathData(stroke)));
  ctx.restore();
}

function render(area, scale) {
  return withTimeout(
    renderArea(document, area, scale, {
      exclude: (element) => element.id === HOST_ID || element.id === "wpadminbar",
    }),
    TIMEOUT_MS
  );
}

/**
 * `spec`:
 *  - { kind: "pin", el, relX, relY } — viewport capture with the pin drawn;
 *  - { kind: "region", area } — `area` in document coordinates;
 *  - { kind: "drawing", area, drawing: { strokes (document coords), color, width } }.
 * Resolves to { blob, width, height }.
 */
export async function captureAnnotation(spec) {
  const root = document.documentElement;
  if (spec.kind === "region" || spec.kind === "drawing") {
    const area = spec.area;
    const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const scale = Math.min(dpr, AREA_MAX / Math.max(area.width, area.height, 1));
    const canvas = await render(area, scale);
    if (spec.kind === "drawing" && spec.drawing) {
      drawStrokes(canvas.getContext("2d"), area, scale, spec.drawing);
    }
    const blob = await encode(canvas);
    return { blob, width: canvas.width, height: canvas.height };
  }

  // Pin: the visible part of the page (clientWidth: without the scrollbar).
  const width = root.clientWidth || window.innerWidth;
  const height = root.clientHeight || window.innerHeight;
  const area = { left: window.scrollX, top: window.scrollY, width, height };
  const scale = Math.min(1, VIEWPORT_WIDTH / width);

  // Snapshot the pin's point with the SAME scroll as the render, so the
  // marker lands exactly where the pin is.
  let pinPt = null;
  if (spec.el && spec.el.getBoundingClientRect) {
    const r = spec.el.getBoundingClientRect();
    if (r.width || r.height) {
      pinPt = {
        x: r.left + r.width * (spec.relX == null ? 0.5 : spec.relX),
        y: r.top + r.height * (spec.relY == null ? 0.5 : spec.relY),
      };
    }
  }

  const canvas = await render(area, scale);
  if (pinPt) drawPin(canvas.getContext("2d"), pinPt.x * scale, pinPt.y * scale);
  const blob = await encode(canvas);
  return { blob, width: canvas.width, height: canvas.height };
}
