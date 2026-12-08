// Drawing geometry for the freehand annotation tool.
//
// `pathData`, `resample` and `recognizeEllipse` are adapted from WordPress
// Studio (Automattic), packages/agent/protocol/inspector/drawing.ts.
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Points are { x, y } in CSS pixels. Stored drawings use a compact text form
// ("x,y x,y …", see encodePoints): Firestore refuses nested arrays, and every
// annotation of an application lives in ONE Firestore document, so a drawing
// must stay small.

const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const position = (p) => Math.round(p.x * 100) / 100 + " " + Math.round(p.y * 100) / 100;

// Smooth SVG path through the points (quadratic curves between midpoints);
// a closed stroke (first point === last point) gets a closed path.
export function pathData(points) {
  if (!points.length) return "";
  if (points.length === 1) return "M" + position(points[0]) + "l0.01 0";
  if (points.length === 2) return "M" + position(points[0]) + "L" + position(points[1]);
  const first = points[0];
  const last = points[points.length - 1];
  const closed = first.x === last.x && first.y === last.y;
  const count = points.length - (closed ? 1 : 0);
  let path = "M" + position(closed ? midpoint(points[count - 1], first) : first);
  for (let i = closed ? 0 : 1; i < count; i++) {
    const next = closed || i < count - 1 ? midpoint(points[i], points[(i + 1) % count]) : last;
    path += "Q" + position(points[i]) + " " + position(next);
  }
  return path + (closed ? "Z" : "");
}

function resample(points, count) {
  const distances = [0];
  for (let i = 1; i < points.length; i++) {
    distances.push(
      distances[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y)
    );
  }
  const length = distances[distances.length - 1];
  if (!length) return [];
  let segment = 1;
  return Array.from({ length: count }, (_, index) => {
    const distance = (length * index) / (count - 1);
    while (segment < distances.length - 1 && distances[segment] < distance) segment++;
    const a = points[segment - 1];
    const b = points[segment];
    const fraction =
      (distance - distances[segment - 1]) / (distances[segment] - distances[segment - 1] || 1);
    return { x: a.x + (b.x - a.x) * fraction, y: a.y + (b.y - a.y) * fraction };
  });
}

// A hand-drawn loop that is close enough to an ellipse comes back as a clean
// ellipse (65 points, closed); anything else returns null. Strict on purpose:
// a scribble, an arc or a spiral stays as drawn.
export function recognizeEllipse(points) {
  if (points.length < 12) return null;
  const samples = resample(points, 65);
  if (!samples.length) return null;
  const center = samples
    .slice(0, -1)
    .reduce((sum, p) => ({ x: sum.x + p.x / 64, y: sum.y + p.y / 64 }), { x: 0, y: 0 });
  let xx = 0;
  let yy = 0;
  let xy = 0;
  for (const p of samples) {
    const x = p.x - center.x;
    const y = p.y - center.y;
    xx += x * x;
    yy += y * y;
    xy += x * y;
  }
  const rotation = Math.atan2(2 * xy, xx - yy) / 2;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const local = samples.map((p) => ({
    x: (p.x - center.x) * cos + (p.y - center.y) * sin,
    y: -(p.x - center.x) * sin + (p.y - center.y) * cos,
  }));
  const left = Math.min(...local.map((p) => p.x));
  const right = Math.max(...local.map((p) => p.x));
  const top = Math.min(...local.map((p) => p.y));
  const bottom = Math.max(...local.map((p) => p.y));
  let rx = (right - left) / 2;
  let ry = (bottom - top) / 2;
  if (Math.min(rx, ry) < 10 || Math.max(rx, ry) / Math.min(rx, ry) > 8) return null;
  const first = points[0];
  const last = points[points.length - 1];
  if (Math.hypot(first.x - last.x, first.y - last.y) > Math.min(rx, ry) * 0.75) return null;
  const cx = (left + right) / 2;
  const cy = (top + bottom) / 2;
  let error = 0;
  let turn = 0;
  let travel = 0;
  let previousAngle;
  for (const p of local) {
    const x = (p.x - cx) / rx;
    const y = (p.y - cy) / ry;
    const deviation = Math.abs(Math.hypot(x, y) - 1);
    if (deviation > 0.27) return null;
    error += (deviation * deviation) / local.length;
    const angle = Math.atan2(y, x);
    if (previousAngle !== undefined) {
      const delta = Math.atan2(Math.sin(angle - previousAngle), Math.cos(angle - previousAngle));
      turn += delta;
      travel += Math.abs(delta);
    }
    previousAngle = angle;
  }
  if (error > 0.0121 || Math.abs(turn) < 5.4 || Math.abs(turn) > 7.1 || travel > Math.abs(turn) * 1.15) {
    return null;
  }
  if (Math.max(rx, ry) / Math.min(rx, ry) < 1.12) rx = ry = (rx + ry) / 2;
  const phase = Math.atan2((local[0].y - cy) / ry, (local[0].x - cx) / rx);
  const result = Array.from({ length: 64 }, (_, index) => {
    const angle = phase + Math.sign(turn) * (index / 64) * Math.PI * 2;
    const x = cx + Math.cos(angle) * rx;
    const y = cy + Math.sin(angle) * ry;
    return { x: center.x + x * cos - y * sin, y: center.y + x * sin + y * cos };
  });
  result.push({ ...result[0] });
  return result;
}

// --- Faaaster additions (storage) -------------------------------------------

function distanceToSegment(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  if (!length) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

// Ramer–Douglas–Peucker: drops the points a stroke does not need to keep its
// shape within `epsilon` px (a freehand stroke of 300 samples keeps ~40).
export function simplify(points, epsilon = 1) {
  if (points.length < 3) return points.slice();
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [start, end] = stack.pop();
    let farthest = -1;
    let max = epsilon;
    for (let i = start + 1; i < end; i++) {
      const d = distanceToSegment(points[i], points[start], points[end]);
      if (d > max) {
        max = d;
        farthest = i;
      }
    }
    if (farthest !== -1) {
      keep[farthest] = 1;
      stack.push([start, farthest], [farthest, end]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

// "x,y x,y …", integers, relative to (originX, originY).
export function encodePoints(points, originX = 0, originY = 0) {
  return points
    .map((p) => Math.round(p.x - originX) + "," + Math.round(p.y - originY))
    .join(" ");
}

export function decodePoints(value) {
  if (typeof value !== "string") return [];
  const points = [];
  for (const pair of value.trim().split(/\s+/)) {
    const [x, y] = pair.split(",").map(Number);
    if (Number.isFinite(x) && Number.isFinite(y)) points.push({ x, y });
  }
  return points;
}

export function boundsOf(strokes) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const stroke of strokes) {
    for (const p of stroke) {
      if (p.x < left) left = p.x;
      if (p.y < top) top = p.y;
      if (p.x > right) right = p.x;
      if (p.y > bottom) bottom = p.y;
    }
  }
  if (left === Infinity) return null;
  return { left, top, width: right - left, height: bottom - top };
}
