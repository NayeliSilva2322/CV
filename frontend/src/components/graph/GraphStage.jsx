import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PALETTE_EVENT, readColor } from "../../styles/palette";

// Escenario del grafo: una nube 3D a pantalla completa con Cyndi en el centro.
// Las posiciones de los nodos son fijas; lo único que se mueve es la cámara:
// - Reposo: gira alrededor de la nube; se arrastra y la rueda acerca o aleja.
// - Tema abierto: viaja hasta el tema, y se inclina hacia la rama que se lee.
// - Búsqueda: mira hacia las coincidencias; el resto se apaga en su sitio.
// Los nodos son botones reales (teclado y lector de pantalla); las líneas y los
// puntos que viajan se dibujan en un canvas detrás.

const SIZE = { root: 120, hub: 50, leaf: 20, tool: 24 }; // px a escala 1
// Un ícono por tema (trazo de 24 × 24)
const ICONS = {
  proyectos: "M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",
  experiencia: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  skills: "M13 2.5L5 13.5h6l-1 8 8-11h-6l1-8z",
  investigacion: "M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9",
  voluntariado: "M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z",
  "sobre-mi": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6",
  contacto: "M3.5 6h17v12.5h-17zM4 6.5l8 6.5 8-6.5",
};
const RATE = 5; // ritmo de la cámara; va con --move en tokens.css
const mod = (v, n) => ((v % n) + n) % n;

function fib(i, n) {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}

const unit3 = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };

// Reparte puntos sobre una esfera: se repelen entre sí hasta quedar parejos
function spread(points) {
  let pts = points.map(unit3);
  for (let step = 0; step < 200; step += 1) {
    pts = pts.map((p, i) => {
      const f = [0, 0, 0];
      pts.forEach((q, k) => {
        if (k === i) return;
        const d = p.map((v, a) => v - q[a]);
        const l = Math.hypot(...d);
        d.forEach((v, a) => { f[a] += v / l ** 3; });
      });
      return unit3(p.map((v, a) => v + 0.04 * f[a]));
    });
  }
  return pts;
}

// Corona de ramas alrededor de la dirección de su tema
function crown(d, count, turn) {
  const u = unit3([d[2], 0, -d[0]]);
  const v = [d[1] * u[2], d[2] * u[0] - d[0] * u[2], -d[1] * u[0]];
  const open = count > 7 ? 0.5 : count > 4 ? 0.46 : 0.38;
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + turn;
    return d.map((c, k) => (c * Math.cos(open) + (u[k] * Math.cos(a) + v[k] * Math.sin(a)) * Math.sin(open)) * 1.06);
  });
}

// Posición fija de cada nodo en la nube (radio 1). Se calcula una sola vez y
// siempre da lo mismo: los temas parejos alrededor de Cyndi y sus ramas afuera.
function place(graph, hubIds) {
  const home = { root: [0, 0, 0] };
  const dirs = spread(hubIds.map((_, h) => fib(h, hubIds.length)));
  hubIds.forEach((hid, h) => { home[hid] = dirs[h].map((v) => v * 0.62); });
  const counts = hubIds.map((hid) => graph.nodes.filter((n) => n.kind === "leaf" && n.hub === hid).length);
  const crowns = dirs.map((d, h) => crown(d, counts[h], h));
  // cada corona gira hasta quedar lo más lejos posible de las vecinas
  for (let pass = 0; pass < 3; pass += 1) {
    dirs.forEach((d, h) => {
      const others = crowns.flatMap((c, k) => (k === h ? [] : c));
      let best = -1;
      for (let k = 0; k < 24; k += 1) {
        const c = crown(d, counts[h], (k / 24) * ((Math.PI * 2) / counts[h]));
        const room = Math.min(...c.flatMap((p) => others.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]))));
        if (room > best) { best = room; crowns[h] = c; }
      }
    });
  }
  hubIds.forEach((hid, h) => crowns[h].forEach((p, i) => { home[`${hid}:${i}`] = p; }));
  const tool = graph.nodes.find((n) => n.kind === "tool");
  if (tool) home.tool = home[tool.parent].map((v) => v * 1.22);
  return home;
}

export default function GraphStage({ graph, hubIds, hub, lit, hits, active, progress, panelRef, wheelRef, onPick, nodeLabel }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const els = useRef({});
  const body = useRef({}); // estado animado de cada nodo: x, y, escala, opacidad
  const live = useRef({});
  live.current = { hub, lit, hits, onPick };
  const cam = useRef({ yaw: 1.1, pitch: -0.24, toYaw: 1.1, toPitch: -0.24, zoom: 1, near: 1, grow: 0, at: [0, 0, 0], key: "", cx: null, cy: null });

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
    // Colores de la paleta activa, para lo que se dibuja en el canvas
    let PINK;
    let GOLD;
    let LILAC;
    const dye = () => { [PINK, GOLD, LILAC] = ["--sky-rgb", "--orange-rgb", "--leaf-rgb"].map(readColor); };
    dye();
    window.addEventListener(PALETTE_EVENT, dye);
    const mates = {}; // con quién se relaciona cada nodo
    graph.links.forEach(({ a, b }) => { (mates[a] ||= new Set()).add(b); (mates[b] ||= new Set()).add(a); });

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

    // Gira la cámara, por el camino más corto, hasta mirar de frente un punto
    const face = (p, aside = 0) => {
      const flat = Math.hypot(p[0], p[2]);
      const yaw = Math.atan2(-p[0], p[2]) + aside;
      c.toYaw = c.yaw + mod(yaw - c.yaw + Math.PI, Math.PI * 2) - Math.PI;
      c.toPitch = Math.atan2(p[1], flat) * (aside ? 0.6 : 1);
      vx = 0; vy = 0;
    };
    const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
    const leavesOf = (h) => nodes.filter((n) => n.kind === "leaf" && n.hub === h);

    const frame = (time) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      if (!reduce) clock += dt;
      const { hub: h, hits: found, lit: on } = live.current;
      const ease = reduce ? 1 : 1 - Math.exp(-dt * RATE);
      const turn = reduce ? 1 : 1 - Math.exp(-dt * (drag ? 20 : RATE));

      // ---- Cámara: qué mira y desde dónde ----
      const key = h ? `h:${h}` : found?.size ? `q:${[...found].join()}` : "";
      if (key !== c.key) {
        c.key = key;
        // de costado, para que también se vea a Cyndi detrás del tema
        if (h) face(home[h], 0.9);
        else if (key) {
          const sum = [...found].reduce((a, id) => a.map((v, i) => v + home[id][i]), [0, 0, 0]);
          if (Math.hypot(...sum) > 0.3) face(sum);
        }
      }
      if (!drag) {
        c.toYaw += vx; c.toPitch += vy; vx *= 0.93; vy *= 0.93;
        if (!reduce && !hover && !key) c.toYaw += dt * 0.1;
      }
      c.toPitch = Math.max(-1.2, Math.min(1.2, c.toPitch));
      c.yaw += (c.toYaw - c.yaw) * turn;
      c.pitch += (c.toPitch - c.pitch) * turn;

      let look = home.root;
      if (h) {
        look = home[h].map((v) => v * 1.2);
        const leaves = leavesOf(h);
        const pos = Math.max(0, Math.min(leaves.length - 1, progress.current));
        const i = Math.floor(pos);
        const branch = mix(home[leaves[i].id], home[(leaves[i + 1] || leaves[i]).id], pos - i);
        look = mix(look, branch, 0.3);
        if (home.tool || mates[`${h}:${on}`]) look = mix(look, home.root, 0.6); // para que entren sus relaciones
      }
      c.at = mix(c.at, look, ease);
      // Nodo del que se muestran las relaciones: el que se señala o el que se lee
      const from = hover || (home.tool ? "tool" : null) || (h && on != null ? `${h}:${on}` : null);
      const mine = mates[from];
      // si tiene relaciones en otros temas, la cámara se aleja un poco para verlas
      c.near += ((h ? (mates[from] || mates[`${h}:${on}`] ? 1.25 : 1.7) : c.zoom) - c.near) * ease;

      // El centro se corre para dejar lugar al panel
      const side = h && !narrow.matches ? panelRef.current?.offsetWidth || 0 : 0;
      const free = W - side;
      const top = narrow.matches ? 0 : 60;
      const gx = free / 2;
      const gy = top + (H - top) / 2 - (narrow.matches ? (h ? 0 : 44) : 12);
      c.cx = c.cx == null ? gx : c.cx + (gx - c.cx) * ease;
      c.cy = c.cy == null ? gy : c.cy + (gy - c.cy) * ease;
      c.free = c.free == null ? free : c.free + (free - c.free) * ease;
      const unit = Math.min(c.free * 0.4, (H - top) * 0.4);
      const R = unit * c.grow * c.near;
      c.face = (c.face ?? 1) + ((h ? 0.78 : 1) - (c.face ?? 1)) * ease; // el retrato cede protagonismo al tema

      // ---- Proyección: la misma para todos los nodos ----
      const cy = Math.cos(c.yaw);
      const sy = Math.sin(c.yaw);
      const cp = Math.cos(c.pitch);
      const sp = Math.sin(c.pitch);
      const state = body.current;
      const goal = {};
      nodes.forEach((n) => {
        const [a, b, d] = home[n.id].map((v, i) => v - c.at[i]);
        const z0 = d * cy - a * sy;
        const z = b * sp + z0 * cp; // positivo: hacia quien mira
        const f = 3 / Math.max(1, 3 - z);
        const depth = Math.max(0, Math.min(1, (z + 1.05) / 2.1));
        const s = state[n.id] || (state[n.id] = { o: 0, m: 1 });

        // Lo único propio de cada nodo es cuánto se enciende
        let o = n.kind === "root" ? 1 : 0.3 + depth * 0.7;
        let near = n.kind !== "leaf" || depth > 0.52;
        let pri = (n.kind === "root" ? -3 : n.kind === "hub" ? -2 : 0) - z * 0.5;
        let m = 1;
        if (h) {
          const family = n.hub === h;
          const match = !found || n.kind !== "leaf" || found.has(n.id);
          const read = n.kind === "leaf" && n.index === on;
          near = n.id === "root" || (family && match);
          o = n.id === "root" ? 1 : family ? (match ? 1 : 0.35) : n.kind === "hub" ? 0.28 : 0.13;
          pri = n.id === h ? -9 : n.kind === "tool" ? -8.5 : family && read ? -8 : n.id === "root" ? -7 : -z;
          if (family && read) m = 1.3;
        } else if (found) {
          const parent = n.kind === "hub" && [...found].some((id) => id.startsWith(`${n.id}:`));
          near = found.has(n.id) || parent || n.id === "root";
          o = found.has(n.id) ? 1 : parent || n.id === "root" ? 0.75 : 0.07;
          pri = found.has(n.id) ? -5 - z : -z;
          if (found.has(n.id)) m = 1.25;
        }
        if (mine?.has(n.id) && !(h && found && !found.has(n.id) && n.kind === "leaf")) {
          near = true;
          o = 1;
          pri = Math.min(pri, -7.5);
        }
        s.o += ((n.id === hover ? Math.max(0.9, o) : o) - s.o) * ease;
        s.m += (m - s.m) * ease;
        s.x = (a * cy + d * sy) * R * f;
        s.y = (b * cp - z0 * sp) * R * f;
        s.s = Math.min(1.7, (unit / 270) * f * c.grow * (n.kind === "root" ? c.face : c.near ** 0.45) * s.m);
        s.r = (SIZE[n.kind] / 2) * s.s;
        goal[n.id] = { near, pri, o };

        const el = els.current[n.id];
        if (!el) return;
        el.style.transform = `translate3d(${(c.cx + s.x).toFixed(1)}px, ${(c.cy + s.y).toFixed(1)}px, 0)`;
        el.style.opacity = s.o.toFixed(2);
        // en reposo, ningún tema tapa el retrato
        el.style.zIndex = String(n.kind === "root" && !key ? 900 : Math.round((z + 4) * 100));
        el.children[1].style.transform = `translate(-50%, -50%) scale(${s.s.toFixed(3)})`;
        el.lastChild.style.transform = `translate(-50%, ${(s.r + 7).toFixed(1)}px)`;
      });

      // Proyecta un punto cualquiera del espacio (curvas entre temas)
      const project = (p) => {
        const [a, b, d] = p.map((v, i) => v - c.at[i]);
        const z0 = d * cy - a * sy;
        const f = 3 / Math.max(1, 3 - (b * sp + z0 * cp));
        return [c.cx + (a * cy + d * sy) * R * f, c.cy + (b * cp - z0 * sp) * R * f];
      };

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

      g.clearRect(0, 0, W, H);

      // Relaciones entre temas: curvas punteadas que rodean la nube
      g.lineCap = "round";
      g.setLineDash([0.5, 6]);
      graph.links.forEach(({ a, b }, i) => {
        const p = state[a];
        const q = state[b];
        const on2 = from && (a === from || b === from);
        const both = found && !h && [a, b].every((id) => found.has(id) || !id.includes(":"));
        const alpha = Math.min(p.o, q.o) * (on2 ? 0.95 : h || (found && !both) ? 0 : hover ? 0.08 : both ? 0.55 : 0.2);
        if (alpha < 0.02) return;
        const mid = mix(home[a], home[b], 0.5);
        const l = Math.hypot(...mid);
        const bend = project(l < 0.15 ? mid.map((v, k) => v + (k === 1 ? 0.9 : 0)) : mid.map((v) => (v / l) * Math.max(1, l * 1.25)));
        const x1 = c.cx + p.x;
        const y1 = c.cy + p.y;
        const x2 = c.cx + q.x;
        const y2 = c.cy + q.y;
        // si la curva pasa por el retrato, se aparta lo justo para rodearlo
        const face = state.root;
        const fx = c.cx + face.x;
        const fy = c.cy + face.y;
        const clear = face.r + 16;
        for (let turn2 = 0; turn2 < 5; turn2 += 1) {
          let near2 = clear;
          let push = null;
          for (let k = 1; k < 16; k += 1) {
            const u = k / 16;
            const w = 1 - u;
            const dx = w * w * x1 + 2 * w * u * bend[0] + u * u * x2 - fx;
            const dy = w * w * y1 + 2 * w * u * bend[1] + u * u * y2 - fy;
            const d = Math.hypot(dx, dy);
            if (d < near2) { near2 = d; push = [dx / (d || 1), dy / (d || 1)]; }
          }
          if (!push) break;
          bend[0] += push[0] * (clear - near2) * 2;
          bend[1] += push[1] * (clear - near2) * 2;
        }
        // se desvanece hacia el nodo lejano
        const fade = g.createLinearGradient(x1, y1, x2, y2);
        const [k1, k2] = b === from ? [0.35, 1] : [1, on2 ? 0.35 : 1];
        fade.addColorStop(0, `rgba(${LILAC}, ${(alpha * k1).toFixed(3)})`);
        fade.addColorStop(1, `rgba(${LILAC}, ${(alpha * k2).toFixed(3)})`);
        g.strokeStyle = fade;
        g.lineWidth = on2 ? 1.8 : 1.2;
        g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(bend[0], bend[1], x2, y2); g.stroke();
        if (!on2 || reduce) return;
        const u = (clock * 0.22 + i * 0.21) % 1;
        const w = 1 - u;
        g.fillStyle = `rgba(${LILAC}, 1)`;
        g.beginPath(); g.arc(w * w * x1 + 2 * w * u * bend[0] + u * u * x2, w * w * y1 + 2 * w * u * bend[1] + u * u * y2, 2.6, 0, 7); g.fill();
      });
      g.setLineDash([]);

      // Líneas de cada tema con sus ramas, y puntos que viajan
      graph.edges.forEach((e, i) => {
        const a = state[e.a];
        const b = state[e.b];
        if (!a || !b) return;
        const root = e.a === "root";
        const family = h && e.hub === h;
        const alpha = Math.min(a.o, b.o) * (family ? 0.75 : h ? 0.2 : found ? (root ? 0.25 : 0.6) : root ? 0.42 : 0.3);
        if (alpha < 0.02) return;
        const gold = e.b === "tool" || (family && e.b === `${h}:${on}`);
        const x1 = c.cx + a.x;
        const y1 = c.cy + a.y;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        g.strokeStyle = `rgba(${gold ? GOLD : PINK}, ${alpha.toFixed(3)})`;
        g.lineWidth = gold ? 2 : root ? 2.2 : 1.1; // Cyndi-tema más gruesa que tema-rama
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
      c.toYaw += vx; c.toPitch += vy;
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
      window.removeEventListener(PALETTE_EVENT, dye);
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
            className={cls}
            ref={(el) => { els.current[n.id] = el; }}
            aria-label={nodeLabel(n)}
            aria-pressed={n.kind === "hub" ? n.id === hub : undefined}
            onClick={() => live.current.onPick(n)}
          >
            <span className="gn__hit" />
            <span className="gn__dot">
              {n.kind === "root" && <img src="/profile/photo.png" alt="" draggable="false" />}
              {n.kind === "hub" && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[n.id]} /></svg>}
            </span>
            <span className="gn__label">{n.label}</span>
          </button>
        );
      })}
    </div>
  );
}
