import { useEffect, useRef, useState } from "preact/hooks";
import { buildAnchor, elementAt } from "../lib/anchor.js";
import { pathData, recognizeEllipse } from "../lib/geometry.js";

// A zone smaller than this (either side, CSS px) is a slip, not a zone.
const MIN_REGION = 8;
// Live samples of one stroke (the stored drawing is simplified afterwards).
const MAX_STROKE_POINTS = 2048;

function clampPoint(event) {
  return {
    x: Math.max(0, Math.min(window.innerWidth, event.clientX)),
    y: Math.max(0, Math.min(window.innerHeight, event.clientY)),
  };
}

function areaBetween(a, b) {
  const left = Math.floor(Math.min(a.x, b.x));
  const top = Math.floor(Math.min(a.y, b.y));
  return {
    left,
    top,
    width: Math.ceil(Math.max(a.x, b.x)) - left,
    height: Math.ceil(Math.max(a.y, b.y)) - top,
  };
}

// Full-page surface used in comment mode. Page links and buttons are inert
// while commenting (like v1's annotate mode). Three tools:
//  - pin: highlights the hovered element, a click anchors a pin on it;
//  - region: press and drag a rectangle;
//  - draw: freehand strokes; a closed loop close to an ellipse is redrawn as
//    an ellipse (recognizeEllipse), the hand-drawn stroke kept for undo.
// Strokes are in document coordinates, so scrolling between two strokes is
// harmless.
export function CaptureOverlay({ active, tool, onPick, onRegion, onStroke }) {
  const [rect, setRect] = useState(null);
  const [drag, setDrag] = useState(null);
  const [live, setLive] = useState(null);
  const gesture = useRef(null);
  const frame = useRef(0);

  useEffect(() => {
    if (active) return;
    setRect(null);
    setDrag(null);
    setLive(null);
    gesture.current = null;
  }, [active]);

  useEffect(() => {
    setRect(null);
    setDrag(null);
    setLive(null);
    gesture.current = null;
  }, [tool]);

  useEffect(() => () => frame.current && cancelAnimationFrame(frame.current), []);

  if (!active) return null;

  const repaint = () => {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const g = gesture.current;
      if (g && g.kind === "draw") setLive(g.points.slice());
    });
  };

  const onPointerDown = (event) => {
    if (tool === "pin" || event.button !== 0 || event.isPrimary === false) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch (e) {
      // Pointer already gone: the gesture just won't get its pointerup.
    }
    const p = clampPoint(event);
    if (tool === "region") {
      gesture.current = { kind: "region", pointerId: event.pointerId, start: p };
      setDrag(null);
      return;
    }
    const points = [{ x: p.x + window.scrollX, y: p.y + window.scrollY }];
    gesture.current = { kind: "draw", pointerId: event.pointerId, points };
    setLive(points.slice());
  };

  const onPointerMove = (event) => {
    if (tool === "pin") {
      const el = elementAt(event.clientX, event.clientY);
      if (!el || el === document.body) {
        setRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      setRect({ left: r.left, top: r.top, width: r.width, height: r.height });
      return;
    }
    const g = gesture.current;
    if (!g || g.pointerId !== event.pointerId) return;
    if (g.kind === "region") {
      setDrag(areaBetween(g.start, clampPoint(event)));
      return;
    }
    const coalesced = event.getCoalescedEvents ? event.getCoalescedEvents() : [];
    for (const sample of coalesced.length ? coalesced : [event]) {
      if (g.points.length >= MAX_STROKE_POINTS) break;
      const p = clampPoint(sample);
      const next = { x: p.x + window.scrollX, y: p.y + window.scrollY };
      const last = g.points[g.points.length - 1];
      if (Math.hypot(next.x - last.x, next.y - last.y) < 1.5) continue;
      g.points.push(next);
    }
    repaint();
  };

  const onPointerUp = (event) => {
    const g = gesture.current;
    if (!g || g.pointerId !== event.pointerId) return;
    event.preventDefault();
    gesture.current = null;
    if (g.kind === "region") {
      const area = areaBetween(g.start, clampPoint(event));
      setDrag(null);
      if (area.width >= MIN_REGION && area.height >= MIN_REGION) onRegion(area);
      return;
    }
    setLive(null);
    const ellipse = recognizeEllipse(g.points);
    onStroke(ellipse || g.points, ellipse ? g.points : null);
  };

  const onPointerCancel = () => {
    gesture.current = null;
    setDrag(null);
    setLive(null);
  };

  const onClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (tool !== "pin") return;
    const el = elementAt(event.clientX, event.clientY) || document.body;
    onPick(el, event.clientX, event.clientY, buildAnchor(el, event.clientX, event.clientY));
  };

  return (
    <div
      class={"fa-capture fa-tool-" + tool}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onMouseLeave={() => setRect(null)}
      onClick={onClick}
    >
      {tool === "pin" && rect && rect.width > 0 && (
        <div
          class="fa-highlight"
          style={{
            left: rect.left + "px",
            top: rect.top + "px",
            width: rect.width + "px",
            height: rect.height + "px",
          }}
        />
      )}
      {drag && (
        <div
          class="fa-region-live"
          style={{
            left: drag.left + "px",
            top: drag.top + "px",
            width: drag.width + "px",
            height: drag.height + "px",
          }}
        />
      )}
      {live && (
        <svg class="fa-live-stroke">
          <path
            d={pathData(live)}
            transform={`translate(${-window.scrollX} ${-window.scrollY})`}
          />
        </svg>
      )}
    </div>
  );
}
