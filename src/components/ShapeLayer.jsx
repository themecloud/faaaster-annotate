import { statusInfo } from "../config.js";
import { getStatus } from "../lib/model.js";
import { kindOf } from "../lib/anchor.js";
import { decodePoints, pathData } from "../lib/geometry.js";

// The strokes of a drawing, stored relative to its zone at creation
// (shape.w × shape.h) and scaled into the zone's box as it is now: the
// drawing follows its element when the page reflows. The stroke keeps its
// width whatever the scale (non-scaling-stroke).
function Strokes({ shape, box }) {
  const w = shape.w || box.width || 1;
  const h = shape.h || box.height || 1;
  return (
    <svg
      x={box.left}
      y={box.top}
      width={Math.max(1, box.width)}
      height={Math.max(1, box.height)}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      overflow="visible"
    >
      {shape.strokes.map((stroke, index) => (
        <path
          key={index}
          d={pathData(decodePoints(stroke))}
          stroke-width={shape.width || 3}
          vector-effect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function Shape({ kind, shape, box }) {
  if (kind === "drawing" && shape && Array.isArray(shape.strokes)) {
    return <Strokes shape={shape} box={box} />;
  }
  return (
    <rect
      class="fa-shape-rect"
      x={box.left}
      y={box.top}
      width={Math.max(1, box.width)}
      height={Math.max(1, box.height)}
      rx="4"
    />
  );
}

// Zones and drawings of the page (pins are drawn by PinLayer; the numbered
// pin of a zone sits at its top-right corner). Pointer-transparent: the page
// stays usable in browse mode.
export function ShapeLayer({ annotations, positions, openId, draft, draftPos }) {
  const saved = annotations.filter((a) => {
    const pos = positions[a.id];
    return kindOf(a) !== "pin" && pos && pos.box;
  });
  const showDraft = draft && draft.kind !== "pin" && draftPos && draftPos.box;
  if (!saved.length && !showDraft) return null;
  return (
    <svg class="fa-shapes">
      {saved.map((annotation) => {
        const status = statusInfo(getStatus(annotation));
        const cls =
          "fa-shape" +
          (annotation.id === openId ? " fa-shape-open" : "") +
          (status.key === "done" ? " fa-shape-done" : "");
        return (
          <g key={annotation.id} class={cls} style={{ "--fa-pin-color": status.color }}>
            <Shape
              kind={kindOf(annotation)}
              shape={annotation.meta && annotation.meta.shape}
              box={positions[annotation.id].box}
            />
          </g>
        );
      })}
      {showDraft && (
        <g class="fa-shape fa-shape-open fa-shape-draft">
          <Shape kind={draft.kind} shape={draft.shape} box={draftPos.box} />
        </g>
      )}
    </svg>
  );
}
