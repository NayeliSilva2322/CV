import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import "./SkillSphere.css";

// Skills como esfera 3D conectada con el grafo (CSS 3D, sin WebGL):
// - Cada categoría ocupa un gajo de la esfera. Al girar, la que pasa al frente
//   enciende su nodo; tocar un nodo trae su categoría al frente.
// - Gira sola; también con arrastre o con la rueda (sobre la esfera o el grafo).
// - Tocar una herramienta la detiene y la muestra como un nodo más del grafo.
// - Con "reducir movimiento" queda quieta y responde sin animación.
// - La lista oculta es el contenido accesible; la esfera es decorativa.

const TONES = ["var(--accent-sky)", "var(--accent-orange)", "#8be0c0", "#c3b6ff", "var(--tone-warm)", "var(--tone-pink)"];
const AUTO = 0.21; // giro propio, en radianes por segundo (~5 s por categoría)
const HOLD_MS = 4000; // pausa tras elegir un nodo
const TILT = -0.12;
const LANES = [-0.3, 0.12, -0.08, 0.3]; // posiciones dentro del gajo, para cubrir la superficie

const mod = (v, n) => ((v % n) + n) % n;

export default function SkillSphere({ request = null, skill = null, onPickSkill, onActive, wheelRef }) {
  const { t } = useI18n();
  const groups = t.skillGroups;
  const slice = (Math.PI * 2) / groups.length;
  const [active, setActive] = useState(request?.index ?? 0);
  const stageRef = useRef(null);
  const tagRefs = useRef([]);
  const spin = useRef(null); // { goal, now, hold }
  if (!spin.current) spin.current = { goal: -active * slice, now: -active * slice, hold: 0 };
  const frozen = useRef(false);
  frozen.current = Boolean(skill);
  const pickRef = useRef(onPickSkill);
  pickRef.current = onPickSkill;

  useEffect(() => { onActive?.(active); }, [active, onActive]);

  // Un nodo del grafo trae su categoría al frente por el camino más corto
  const lastRequest = useRef(request?.id);
  useEffect(() => {
    if (!request || request.id === lastRequest.current) return;
    lastRequest.current = request.id;
    if (request.index == null || request.index >= groups.length) return;
    const s = spin.current;
    const turn = mod(-request.index * slice - s.goal + Math.PI, Math.PI * 2) - Math.PI;
    s.goal += turn;
    s.hold = performance.now() + HOLD_MS;
  }, [request, groups.length, slice]);

  // Cada herramienta tiene su propia fila dentro del gajo: así no se enciman
  const tags = useMemo(() => groups.flatMap((g, gi) => {
    // principales al centro, secundarias hacia los polos
    const rows = [];
    [...g.core, ...g.items].forEach((label, k) => {
      const tag = { label, gi, core: k < g.core.length };
      if (k % 2) rows.push(tag); else rows.unshift(tag);
    });
    const gap = Math.min(0.3, 1.86 / Math.max(1, rows.length - 1));
    return rows.map((tag, k) => {
      const y = (k - (rows.length - 1) / 2) * gap;
      return { ...tag, y, r: Math.sqrt(1 - y * y), lon: gi * slice + LANES[k % LANES.length] };
    });
  }), [groups, slice]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = spin.current;
    let front = -1;
    let dragging = false;
    let hovering = false;
    let last = null;
    let downAt = null;
    let raf = 0;
    let visible = true;
    let widths = [];
    let lastW = 0;

    const render = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W) return;
      const radius = Math.min(W * 0.42, H * 0.44); // un círculo perfecto en cualquier panel
      stage.style.setProperty("--d", `${Math.round(radius * 2.1)}px`);
      if (W !== lastW) { lastW = W; widths = tags.map((_, i) => tagRefs.current[i]?.offsetWidth || 0); }
      const now = mod(Math.round(-s.now / slice), groups.length);
      if (now !== front) { front = now; setActive(now); }
      const ct = Math.cos(TILT);
      const st = Math.sin(TILT);
      tags.forEach((tag, i) => {
        const el = tagRefs.current[i];
        if (!el) return;
        const x = Math.sin(tag.lon + s.now) * tag.r;
        const z0 = Math.cos(tag.lon + s.now) * tag.r;
        const y = tag.y * ct - z0 * st;
        const z = tag.y * st + z0 * ct;
        const depth = Math.max(0, Math.min(1, (z + 1) / 2)); // 0 atrás, 1 adelante
        const scale = 0.6 + depth * 0.45;
        const lim = Math.max(0, W / 2 - (widths[i] * scale) / 2 - 6);
        const px = Math.max(-lim, Math.min(lim, x * radius));
        const opacity = (0.1 + depth ** 2 * 0.9) * (tag.gi === front ? 1 : 0.6);
        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${(y * radius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100) + (tag.gi === front ? 100 : 0));
      });
    };

    let before = performance.now();
    const loop = () => {
      const time = performance.now();
      const dt = Math.min(0.1, (time - before) / 1000);
      before = time;
      const still = reduce || dragging || hovering || frozen.current || time < s.hold;
      if (!still) s.goal -= AUTO * dt;
      s.now = reduce ? s.goal : s.now + (s.goal - s.now) * (1 - Math.exp(-7.5 * dt));
      render();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const onDown = (e) => {
      downAt = { x: e.clientX, y: e.clientY, target: e.target };
      dragging = true;
      last = e.clientX;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      s.goal += (e.clientX - last) * 0.007;
      last = e.clientX;
    };
    const onUp = (e) => {
      dragging = false;
      // un toque sin arrastre sobre una herramienta la elige
      if (e.type === "pointerup" && downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 5) {
        const tag = downAt.target.closest?.(".sphere__tag");
        if (tag) pickRef.current?.(tag.dataset.label, Number(tag.dataset.gi));
      }
      downAt = null;
    };
    // sobre una herramienta la esfera espera, para poder leerla y tocarla
    const onOver = (e) => { hovering = e.pointerType === "mouse" && Boolean(e.target.closest?.(".sphere__tag--on")); };
    const onLeave = () => { hovering = false; };
    const turn = (delta) => { if (!frozen.current) s.goal -= Math.max(-160, Math.min(160, delta)) * 0.004; };
    const onWheel = (e) => {
      if (e.ctrlKey || window.matchMedia("(max-width: 900px)").matches) return;
      e.preventDefault();
      turn(e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY);
    };
    if (wheelRef) wheelRef.current = turn;

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerover", onOver);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(stage);
    render();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (wheelRef) wheelRef.current = null;
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerover", onOver);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("wheel", onWheel);
    };
  }, [tags, groups.length, slice, wheelRef]);

  return (
    <section className="section sphere-section">
      <div className="sphere" ref={stageRef} aria-hidden="true" data-skill-keep="">
        {tags.map((tag, i) => (
          <span
            key={`${tag.gi}-${tag.label}`}
            ref={(el) => { tagRefs.current[i] = el; }}
            data-label={tag.label}
            data-gi={tag.gi}
            className={`sphere__tag${tag.gi === active ? " sphere__tag--on" : ""}${tag.core ? " sphere__tag--core" : ""}${skill === tag.label ? " sphere__tag--picked" : ""}`}
            style={{ "--tone": TONES[tag.gi % TONES.length] }}
          >
            {tag.label}
          </span>
        ))}
      </div>
      <p className="sphere__hint">{t.skillsUi.dragHint}</p>
      <ul className="sphere__list">
        {groups.map((g) => <li key={g.category}>{g.category}: {[...g.core, ...g.items].join(", ")}</li>)}
      </ul>
    </section>
  );
}
