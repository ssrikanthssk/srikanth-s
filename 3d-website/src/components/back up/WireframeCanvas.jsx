import { useEffect, useRef } from "react";

const T = (1 + Math.sqrt(5)) / 2;
const VERTS = [
  [-1, T, 0], [1, T, 0], [-1, -T, 0], [1, -T, 0], [0, -1, T], [0, 1, T],
  [0, -1, -T], [0, 1, -T], [T, 0, -1], [T, 0, 1], [-T, 0, -1], [-T, 0, 1],
].map(([x, y, z]) => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
});
const EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10], [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8], [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8], [1, 8], [5, 9], [11, 4], [10, 2], [7, 6],
];

function rotate3D([x, y, z], ax, ay) {
  const y1 = y * Math.cos(ax) - z * Math.sin(ax);
  const z1 = y * Math.sin(ax) + z * Math.cos(ax);
  return [x * Math.cos(ay) + z1 * Math.sin(ay), y1, -x * Math.sin(ay) + z1 * Math.cos(ay)];
}

export default function WireframeCanvas({ pointerRef, opacity }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const nodes = [
      { angle: 0, radius: 1.48, speed: 0.014, tilt: 0.45, color: "#38BDF8", size: 4.5 },
      { angle: 2.1, radius: 1.56, speed: -0.011, tilt: -0.55, color: "#FACC15", size: 4.2 },
      { angle: 4.2, radius: 1.42, speed: 0.017, tilt: 0.2, color: "#4ADE80", size: 4.0 },
      { angle: 1.1, radius: 1.62, speed: 0.009, tilt: -0.25, color: "#FFFFFF", size: 3.5 },
    ];
    let w = 0, h = 0, rotX = 0.35, rotY = 0.45, raf;

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width || 340;
      h = r.height || 340;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const project = ([x, y, z], scale, fov) => {
      const f = fov / (fov + z);
      return { x: w / 2 + x * scale * f, y: h / 2 + y * scale * f, z, scale: f };
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const base = Math.min(w, h) * 0.29;
      const fov = 3.6;
      const { x: px, y: py } = pointerRef.current;
      rotY += 0.0085 + px * 0.015;
      rotX += 0.0045 + py * 0.012;

      const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, base * 1.4);
      g.addColorStop(0, "rgba(255,255,255,0.34)");
      g.addColorStop(0.55, "rgba(241,245,249,0.14)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, base * 1.4, 0, Math.PI * 2);
      ctx.fill();

      [0.45, -0.55].forEach((tilt, idx) => {
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const th = (i / 64) * Math.PI * 2;
          const r = idx === 0 ? 1.48 : 1.56;
          const p = project(
            rotate3D([Math.cos(th) * r, Math.sin(th) * r * Math.sin(tilt), Math.sin(th) * r * Math.cos(tilt)], rotX * 0.5, rotY * 0.7),
            base, fov
          );
          i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = idx === 0 ? "rgba(255,255,255,0.22)" : "rgba(56,189,248,0.26)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      const pv = VERTS.map((v) => project(rotate3D(v, rotX, rotY), base, fov));
      EDGES.forEach(([i, j]) => {
        const a = pv[i], b = pv[j], z = (a.z + b.z) / 2;
        const alpha = Math.max(0.18, Math.min(0.92, 0.58 - z * 0.35));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.lineWidth = z < 0 ? 1.8 : 1.0;
        ctx.stroke();
      });
      pv.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(2.2, 4.2 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = p.z < 0 ? "#FFFFFF" : "rgba(203,213,225,0.65)";
        ctx.fill();
      });

      nodes.forEach((n) => {
        n.angle += n.speed;
        const p = project(
          rotate3D([Math.cos(n.angle) * n.radius, Math.sin(n.angle) * n.radius * Math.sin(n.tilt), Math.sin(n.angle) * n.radius * Math.cos(n.tilt)], rotX * 0.5, rotY * 0.7),
          base, fov
        );
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      raf = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    resize();
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [pointerRef]);

  return <canvas id="hero3dCanvas" ref={canvasRef} style={{ opacity }} />;
}