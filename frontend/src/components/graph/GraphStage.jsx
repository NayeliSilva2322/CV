import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Escenario del grafo: una nube 3D a pantalla completa con Cyndi en el centro.
// - Reposo: gira sola; se arrastra para rotar y la rueda acerca o aleja.
// - Tema abierto: el tema pasa al centro, sus ramas lo rodean y la rama que se
//   lee en el panel gira hasta quedar del lado del panel.
// - Búsqueda: solo quedan las coincidencias, agrupadas alrededor de su tema.
// Los nodos son botones reales (teclado y lector de pantalla); las líneas y los
// puntos que viajan se dibujan en un canvas detrás.

const PINK = "255, 79, 147";
const GOLD = "255, 191, 71";
const SIZE = { root: 120, hub: 56, leaf: 22, tool: 24 }; // px a escala 1
const mod = (v, n) => ((v % n) + n) % n;

function fib(i, n) {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}

// Posición de reposo de cada nodo en la nube (radio 1)
function place(graph, hubIds) {
  const home = { root: [0, 0, 0] };
  hubIds.forEach((hid, h) => {
    const d = fib(h, hubIds.length);
    home[hid] = d.map((v) => v * 0.6);
    const leaves = graph.nodes.filter((n) => n.kind === "leaf" && n.hub === hid);
    // dos ejes perpendiculares a la dirección del tema
    const l = Math.hypot(d[0], d[2]);
    const u = [d[2] / l, 0, -d[0] / l];
    const v = [d[1] * u[2], d[2] * u[0] - d[0] * u[2], -d[1] * u[0]];
    const open = leaves.length > 5 ? 0.52 : 0.4;
    leaves.forEach((n, i) => {
      const a = (i / leaves.length) * Math.PI * 2 + h;
      home[n.id] = d.map((c, k) => (c * Math.cos(open) + (u[k] * Math.cos(a) + v[k] * Math.sin(a)) * Math.sin(open)) * 1.05);
    });
  });
  return home;
}

export default function GraphStage({ graph, hubIds, hub, lit, hits, active, progress, panelRef, wheelRef, onPick, nodeLabel }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const els = useRef({});
  const body = useRef({}); // estado animado de cada nodo: x, y, escala, opacidad
  const live = useRef({});
  live.current = { hub, lit, hits, onPick };
  const cam = useRef({ yaw: 0.5, pitch: -0.18, zoom: 1, grow: 0, ring: 0, cx: null, cy: null });

  // Al abrir la pantalla, la nube crece desde el centro
  useEffect(() => {
    const c = cam.current;
    gsap.killTweensOf(c);
    if (!active) { c.grow = 0; return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) c.grow = 1;
    else gsap.fromTo(c, { grow: 0.15 }, { grow: 1, duration: 1.5, delay: 0.25, ease: "expo.out" });
  }, [active]);

  useEffect(() => {
    if (!active) return undefined;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const g = canvas.getContext("2d");
    const c = cam.current;
    const home = place(graph, hubIds);
    const nodes = graph.nodes;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 900px)");
    let W = 0;
    let H = 0;
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let vx = 0;
    let vy = 0;
    let drag = null;
    let hover = null;
    let labels = {};

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = stage.clientWidth;
      H = stage.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      labels = {};
      nodes.forEach((n) => {
        const el = els.current[n.id]?.lastChild;
        if (el) labels[n.id] = [el.offsetWidth, el.offsetHeight];
      });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    fit();
    document.fonts?.ready.then(fit);

    // Hacia dónde va cada nodo según lo que está abierto
    const goals = (R, rx, ry) => {
      const { hub: h, hits: found, lit: on } = live.current;
      const out = {};
      const cy = Math.cos(c.yaw);
      const sy = Math.sin(c.yaw);
      const cp = Math.cos(c.pitch);
      const sp = Math.sin(c.pitch);
      nodes.forEach((n) => {
        const p = home[n.id] || home[n.parent] || home.root;
        const x = p[0] * cy + p[2] * sy;
        const z0 = p[2] * cy - p[0] * sy;
        const y = p[1] * cp - z0 * sp;
        const z = p[1] * sp + z0 * cp; // positivo: hacia quien mira
        const f = 3 / (3 - z);
        const depth = (z + 1.05) / 2.1;
        const k = (R / 270) * f;
        out[n.id] = n.kind === "root"
          ? { x: 0, y: 0, z: 0, s: Math.max(0.62, Math.min(1.15, R / 270)), o: 1, near: true, pri: -3 }
          : { x: x * R * f, y: y * R * f, z, s: k, o: 0.3 + depth * 0.7, near: n.kind === "hub" || depth > 0.52, pri: (n.kind === "hub" ? -2 : 0) - z };
      });

      if (h) {
        const leaves = nodes.filter((n) => n.kind === "leaf" && n.hub === h);
        const slots = leaves.length + 1; // la última posición es Cyndi
        const step = (Math.PI * 2) / slots;
        nodes.forEach((n) => { Object.assign(out[n.id], { x: out[n.id].x * 1.25, y: out[n.id].y * 1.25, s: out[n.id].s * 0.5, o: n.kind === "hub" ? 0.32 : 0.14, near: false, z: -2 }); });
        const ring = (i, far = 1) => ({ x: Math.cos((i - c.ring) * step) * rx * far, y: Math.sin((i - c.ring) * step) * ry * far });
        out[h] = { x: 0, y: 0, z: 1, s: narrow.matches ? 1.1 : 1.6, o: 1, near: true, pri: -9 };
        out.root = { ...ring(leaves.length), z: 0.5, s: 0.6, o: 1, near: true, pri: -7 };
        leaves.forEach((n) => {
          const match = !found || found.has(n.id);
          out[n.id] = { ...ring(n.index), z: 0.6, s: n.index === on ? 1.5 : 1, o: match ? 1 : 0.35, near: match, pri: n.index === on ? -8 : 0 };
        });
        const tool = nodes.find((n) => n.kind === "tool");
        if (tool) {
          const i = nodes.find((n) => n.id === tool.parent)?.index ?? 0;
          out.tool = { ...ring(i + 0.45, 1.12), z: 2, s: 1, o: 1, near: true, pri: -8.5 };
        }
      } else if (found) {
        const groups = hubIds.map((id) => [id, nodes.filter((n) => n.hub === id && found.has(n.id))]).filter(([, l]) => l.length);
        nodes.forEach((n) => { Object.assign(out[n.id], { x: out[n.id].x * 0.4, y: out[n.id].y * 0.4, o: 0, near: false }); });
        const sway = clock * 0.05;
        groups.forEach(([id, list], gi) => {
          const a = -Math.PI / 2 + sway + (gi / groups.length) * Math.PI * 2;
          const far = groups.length === 1 ? 0 : 0.78;
          const hx = Math.cos(a) * rx * far;
          const hy = Math.sin(a) * ry * far;
          const r = groups.length === 1 ? 0.8 : groups.length < 4 ? 0.42 : 0.34;
          out[id] = { x: hx, y: hy, z: 0.4, s: 0.7, o: 0.9, near: true, pri: -1 };
          list.forEach((n, i) => {
            const b = a + 0.6 + (i / list.length) * Math.PI * 2;
            out[n.id] = { x: hx + Math.cos(b) * rx * r, y: hy + Math.sin(b) * ry * r, z: 0.6, s: 1.15, o: 1, near: true, pri: -2 };
          });
        });
      }
      return out;
    };

    const frame = (time) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      if (!reduce) clock += dt;
      const { hub: h, hits: found, lit: on } = live.current;
      const ease = reduce ? 1 : 1 - Math.exp(-dt * (drag ? 18 : 6));

      if (!drag) {
        c.yaw += vx; c.pitch += vy; vx *= 0.93; vy *= 0.93;
        if (!reduce && !hover) c.yaw += dt * 0.1;
      }
      c.pitch = Math.max(-1.1, Math.min(1.1, c.pitch));

      // El centro se corre para dejar lugar al panel
      const side = h && !narrow.matches ? panelRef.current?.offsetWidth || 0 : 0;
      const free = W - side;
      const top = narrow.matches ? 0 : 60;
      const gx = free / 2;
      const gy = top + (H - top) / 2 - (narrow.matches ? 0 : 12);
      c.cx = c.cx == null ? gx : c.cx + (gx - c.cx) * ease;
      c.cy = c.cy == null ? gy : c.cy + (gy - c.cy) * ease;
      const R = Math.min(free * 0.4, (H - top) * 0.4) * c.grow * (h ? 1 : c.zoom);
      const rx = Math.min(free * 0.34, 330);
      const ry = Math.min((H - top) * 0.36, 290);

      // El anillo sigue al panel por el camino más corto
      if (h) {
        const slots = nodes.filter((n) => n.kind === "leaf" && n.hub === h).length + 1;
        c.ring += (mod(progress.current - c.ring + slots / 2, slots) - slots / 2) * ease;
      }

      const goal = goals(R, rx, ry);
      const state = body.current;
      nodes.forEach((n) => {
        const t = goal[n.id];
        const s = state[n.id] || (state[n.id] = { x: 0, y: 0, s: 0.2, o: 0 });
        const want = n.id === hover ? Math.max(0.9, t.o) : t.o;
        s.x += (t.x - s.x) * ease;
        s.y += (t.y - s.y) * ease;
        s.s += (t.s - s.s) * ease;
        s.o += (want - s.o) * ease;
        s.r = (SIZE[n.kind] / 2) * s.s;
        const el = els.current[n.id];
        if (!el) return;
        el.style.transform = `translate3d(${(c.cx + s.x).toFixed(1)}px, ${(c.cy + s.y).toFixed(1)}px, 0)`;
        el.style.opacity = s.o.toFixed(2);
        el.style.zIndex = String(Math.round((t.z + 3) * 100));
        el.style.visibility = s.o < 0.03 ? "hidden" : "";
        el.children[1].style.transform = `translate(-50%, -50%) scale(${s.s.toFixed(3)})`;
        el.lastChild.style.transform = `translate(-50%, ${(s.r + 7).toFixed(1)}px)`;
      });

      // Etiquetas: primero las importantes; la que choca se oculta
      const used = [];
      [...nodes].sort((a, b) => (a.id === hover ? -99 : goal[a.id].pri) - (b.id === hover ? -99 : goal[b.id].pri)).forEach((n) => {
        const el = els.current[n.id];
        const size = labels[n.id];
        if (!el || !size) return;
        const s = state[n.id];
        const x = c.cx + s.x;
        const y = c.cy + s.y + s.r + 7;
        const box = [x - size[0] / 2 - 4, y, x + size[0] / 2 + 4, y + size[1]];
        const show = (goal[n.id].near || n.id === hover)
          && box[0] > 2 && box[2] < free - 2
          && !used.some((u) => box[0] < u[2] && box[2] > u[0] && box[1] < u[3] && box[3] > u[1]);
        if (show) used.push(box);
        el.classList.toggle("gn--quiet", !show);
        if (goal[n.id].o > 0.5) used.push([x - s.r, c.cy + s.y - s.r, x + s.r, c.cy + s.y + s.r]);
      });

      // Líneas y puntos que viajan
      g.clearRect(0, 0, W, H);
      graph.edges.forEach((e, i) => {
        const a = state[e.a];
        const b = state[e.b];
        if (!a || !b) return;
        const root = e.a === "root";
        const family = h && e.hub === h;
        const alpha = Math.min(a.o, b.o) * (family ? 0.75 : h ? 0.2 : found ? (root ? 0 : 0.6) : root ? 0.42 : 0.3);
        if (alpha < 0.02) return;
        const gold = e.b === "tool" || (family && e.b === `${h}:${on}`);
        const x1 = c.cx + a.x;
        const y1 = c.cy + a.y;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        g.strokeStyle = `rgba(${gold ? GOLD : PINK}, ${alpha.toFixed(3)})`;
        g.lineWidth = gold ? 2 : 1.2;
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + dx, y1 + dy); g.stroke();
        if (reduce || !(family || found || root)) return;
        const dots = family ? 3 : 1;
        g.fillStyle = `rgba(${GOLD}, ${Math.min(1, alpha * 1.6).toFixed(3)})`;
        for (let k = 0; k < dots; k += 1) {
          const u = (clock * (family ? 0.24 : 0.12) + k / dots + i * 0.17) % 1;
          g.beginPath(); g.arc(x1 + dx * u, y1 + dy * u, family ? 2.4 : 1.8, 0, 7); g.fill();
        }
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame((t) => { last = t; frame(t); });

    // ---- Arrastrar gira la nube; un toque sin arrastre abre el nodo ----
    const onDown = (e) => { if (e.button) return; drag = null; stage.dataset.down = `${e.clientX},${e.clientY}`; vx = 0; vy = 0; };
    const onMove = (e) => {
      if (!stage.dataset.down) {
        hover = e.target.closest?.(".gn")?.dataset.id || null;
        return;
      }
      if (!drag) {
        const [x, y] = stage.dataset.down.split(",").map(Number);
        if (Math.hypot(e.clientX - x, e.clientY - y) < 6) return;
        drag = { x: e.clientX, y: e.clientY };
        stage.setPointerCapture(e.pointerId);
        stage.classList.add("gx__stage--drag");
      }
      vx = (e.clientX - drag.x) * 0.005;
      vy = (e.clientY - drag.y) * 0.004;
      c.yaw += vx; c.pitch += vy;
      drag = { x: e.clientX, y: e.clientY };
    };
    const onEnd = () => { delete stage.dataset.down; drag = null; stage.classList.remove("gx__stage--drag"); };
    const onLeave = () => { hover = null; if (!drag) onEnd(); };
    const onFocus = (e) => { hover = e.target.matches(":focus-visible") ? e.target.dataset.id || null : null; };
    const onBlur = () => { hover = null; };
    const onWheel = (e) => {
      if (narrow.matches || e.ctrlKey) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      if (live.current.hub) wheelRef.current?.(delta); // con un tema abierto, la rueda mueve el panel
      else c.zoom = Math.max(0.6, Math.min(1.9, c.zoom * Math.exp(-delta * 0.001)));
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onEnd);
    stage.addEventListener("pointercancel", onEnd);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("focusin", onFocus);
    stage.addEventListener("focusout", onBlur);
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      onEnd();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onEnd);
      stage.removeEventListener("pointercancel", onEnd);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("focusin", onFocus);
      stage.removeEventListener("focusout", onBlur);
      stage.removeEventListener("wheel", onWheel);
    };
  }, [graph, hubIds, active, panelRef, wheelRef, progress]);

  return (
    <div className="gx__stage" ref={stageRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {graph.nodes.map((n) => {
        const cls = ["gn", `gn--${n.kind}`,
          n.id === hub ? "gn--active" : "",
          (n.kind === "leaf" && n.hub === hub && n.index === lit) || hits?.has(n.id) ? "gn--lit" : "",
        ].join(" ");
        return (
          <button
            key={n.id}
            type="button"
            data-id={n.id}
            data-skill-keep={n.kind === "tool" ? "" : undefined}
            className={cls}
            ref={(el) => { els.current[n.id] = el; }}
            aria-label={nodeLabel(n)}
            aria-pressed={n.kind === "hub" ? n.id === hub : undefined}
            onClick={() => live.current.onPick(n)}
          >
            <span className="gn__hit" />
            <span className="gn__dot">{n.kind === "root" && <img src="/profile/photo.png" alt="" draggable="false" />}</span>
            <span className="gn__label">{n.label}</span>
          </button>
        );
      })}
    </div>
  );
}
