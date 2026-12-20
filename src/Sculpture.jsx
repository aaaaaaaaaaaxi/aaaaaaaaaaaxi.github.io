import { useEffect, useRef, useState } from "react";
const { PI, sin, cos } = Math;
const forms = ["Trefoil", "Orbit", "Ripple"];
function curve(t, form) {
  if (form === 1) return [1.58 * cos(t), 1.18 * sin(t), 0.72 * sin(3 * t)];
  if (form === 2) return [1.38 * cos(t), 1.16 * sin(t), 0.61 * cos(5 * t)];
  const r = 1.29 + 0.55 * cos(3 * t);
  return [r * cos(2 * t), r * sin(2 * t), 0.78 * sin(3 * t)];
}
// Sample circles normal to the curve, with loose particles around the surface.
function sample(form) {
  let seed = 87;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = [];
  for (let i = 0; i < 360; i++) {
    const t = (i / 360) * 2 * PI;
    const c = curve(t, form);
    const d = curve(t + 0.001, form).map((v, k) => v - c[k]);
    const h = Math.hypot(d[0], d[1]);
    const [x, y, z] = d.map((v) => v / Math.hypot(...d));
    const u = d[0] / h,
      v = d[1] / h;
    for (let j = 0; j < 132; j++) {
      const a = 2 * PI * (j / 132 + 0.03 * sin(4 * t));
      const r =
        (form === 0 ? 0.416 : 0.51) + 0.05 * cos(t * 6) + 0.56 * random() ** 12;
      const b = r * cos(a),
        e = r * sin(a);
      points.push([
        c[0] - v * b - z * u * e,
        c[1] + u * b - z * v * e,
        c[2] + e * Math.hypot(x, y),
        0.48 + random() ** 3 * 1.18,
      ]);
    }
  }
  return points;
}
function paint(canvas, points, angle) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth,
    height = canvas.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.29);
  const scale = Math.min(width / 4.9, height / 4.38);
  const c = cos(angle),
    s = sin(angle);
  ctx.fillStyle = "#163fff";
  for (const [x, y, z, size] of points) {
    const depth = x * s + z * c;
    const yy = y * 0.91 + depth * 0.414;
    const zz = depth * 0.91 - y * 0.414;
    const k = scale * (1 + zz * 0.067);
    ctx.globalAlpha = Math.min(1, Math.max(0.08, 0.51 + zz * 0.32));
    const r = size * (k / 76);
    ctx.fillRect((x * c - z * s) * k, yy * k, r, r);
  }
}
export default function Sculpture() {
  const canvas = useRef(null);
  const [form, set] = useState(0);
  const angle = useRef(0.18);
  const drag = useRef(null);
  const draw = useRef(null);
  useEffect(() => {
    const points = sample(form);
    let frame;
    draw.current = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        paint(canvas.current, points, angle.current),
      );
    };
    const observer = new ResizeObserver(draw.current);
    observer.observe(canvas.current);
    draw.current();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [form]);
  function turn(d) {
    angle.current += d;
    draw.current();
  }
  function switchForm(delta) {
    angle.current = 0.18;
    set((form + delta + forms.length) % forms.length);
  }
  return (
    <div className="sculpture">
      <canvas
        ref={canvas}
        aria-label="Interactive point cloud. Drag horizontally or use the left and right arrow keys to rotate."
        tabIndex={0}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (drag.current !== null) {
            turn((e.clientX - drag.current) * 0.009);
            drag.current = e.clientX;
          }
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            turn(e.key === "ArrowRight" ? 0.15 : -0.15);
          }
        }}
      />
      <div className="caption mono">
        <button aria-label="Previous form" onClick={() => switchForm(-1)}>
          ←
        </button>
        <span aria-live="polite">
          0{form + 1} / {forms[form]}
        </span>
        <button aria-label="Next form" onClick={() => switchForm(1)}>
          →
        </button>
      </div>
    </div>
  );
}
