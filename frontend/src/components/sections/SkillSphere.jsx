import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import "./SkillSphere.css";

// Skills como esfera 3D interactiva (CSS 3D, sin WebGL):
// - Arrastra para girarla; gira sola cuando nadie la toca.
// - Elige una categoría a la derecha: sus herramientas se iluminan en la
//   esfera y el panel muestra dónde las usaste.
// - Con "reducir movimiento" la esfera queda quieta (se puede seguir arrastrando).
// - La lista del panel es el contenido accesible; la esfera es decorativa.

const TONES = ["#22c3ff", "#ff7a29", "#8be0c0", "#c3b6ff", "#ffd166", "#ff8fb1"];

export default function SkillSphere({ embedded = false, focus = null, skill = null, onPickSkill, onClearSkill }) {
  const { t } = useI18n();
  const groups = t.skillGroups;
  const [active, setActive] = useState(focus ?? 0);
  useEffect(() => { if (focus != null) setActive(focus); }, [focus]);
  // Al elegir una herramienta, mostrar su categoría
  useEffect(() => {
    if (!skill) return;
    const gi = groups.findIndex((g) => [...g.core, ...g.items].includes(skill));
    if (gi >= 0) setActive(gi);
  }, [skill, groups]);
  // Mientras hay una herramienta elegida, la esfera se queda quieta
  const frozen = useRef(false);
  frozen.current = Boolean(skill);
  const pickRef = useRef(onPickSkill);
  pickRef.current = onPickSkill;
  const stageRef = useRef(null);
  const tagRefs = useRef([]);

  // Todas las herramientas, con su categoría, repartidas en una esfera (Fibonacci)
  const tags = useMemo(() => {
    // Esfera: principales + 2 secundarias por categoría (el resto vive en el panel)
    const list = groups.flatMap((g, gi) => [...g.core, ...g.items.slice(0, 2)].map((label, k) => ({ label, gi, core: k < g.core.length })));
    const n = list.length;
    return list.map((tag, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      return { ...tag, x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });
  }, [groups]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rx = -0.25;
    let ry = 0;
    let vx = 0;
    let vy = reduce ? 0 : 0.0035;
    let dragging = false;
    let last = null;
    let raf = 0;
    let visible = true;

    // anchos de las etiquetas (para que ninguna se salga del borde en pantallas angostas)
    let widths = [];
    let lastW = 0;
    const render = () => {
      const W = stage.clientWidth;
      const radius = Math.min(W, stage.clientHeight) * 0.44;
      if (W !== lastW) { lastW = W; widths = tags.map((_, i) => tagRefs.current[i]?.offsetWidth || 0); }
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      tags.forEach((tag, i) => {
        const el = tagRefs.current[i];
        if (!el) return;
        // rotación en Y y luego en X
        const x1 = tag.x * cy + tag.z * sy;
        const z1 = -tag.x * sy + tag.z * cy;
        const y2 = tag.y * cx - z1 * sx;
        const z2 = tag.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 atrás, 1 adelante
        const scale = 0.55 + depth * 0.6;
        const lim = Math.max(0, W / 2 - (widths[i] * scale) / 2 - 4);
        const px = Math.max(-lim, Math.min(lim, x1 * radius));
        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.08 + depth * depth * 0.92).toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const loop = () => {
      if (frozen.current && !dragging) { vx = 0; vy = 0; render(); raf = visible ? requestAnimationFrame(loop) : 0; return; }
      if (!dragging) {
        ry += vy;
        rx += vx;
        vx *= 0.95;
        if (!reduce) vy += (0.0035 - vy) * 0.02; // vuelve a su giro lento
        else vy *= 0.95;
      }
      render();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    let downAt = null;
    const onDown = (e) => {
      downAt = { x: e.clientX, y: e.clientY, target: e.target };
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging || !last) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      ry += dx * 0.006;
      rx = Math.max(-1.2, Math.min(1.2, rx - dy * 0.006));
      vy = dx * 0.006;
      vx = -dy * 0.004;
      if (reduce) render();
    };
    const onUp = (e) => {
      dragging = false;
      last = null;
      // un toque sin arrastre sobre una herramienta la elige
      if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 5) {
        const tag = downAt.target.closest?.(".sphere__tag");
        if (tag) pickRef.current?.(tag.dataset.label, Number(tag.dataset.gi));
      }
      downAt = null;
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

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
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [tags]);

  const group = groups[active];

  return (
    <section id={embedded ? undefined : "skills"} className="section sphere-section">
      {!embedded && <SectionHeading index="03" title={t.sectionTitles.skills} />}

      <div className="sphere-layout">
        <div className={`sphere${skill ? " sphere--frozen" : ""}`} ref={stageRef} aria-hidden="true" data-skill-keep="">
          {tags.map((tag, i) => (
            <span
              key={`${tag.label}-${i}`}
              ref={(el) => { tagRefs.current[i] = el; }}
              data-label={tag.label}
              data-gi={tag.gi}
              className={`sphere__tag${tag.gi === active ? " sphere__tag--on" : ""}${tag.core ? " sphere__tag--core" : ""}${skill === tag.label ? " sphere__tag--picked" : ""}${skill && skill !== tag.label ? " sphere__tag--dim" : ""}`}
              style={{ "--tone": TONES[tag.gi % TONES.length] }}
            >
              {tag.label}
            </span>
          ))}
          <p className="sphere__hint">{t.skillsUi.dragHint}</p>
        </div>

        <div className="sphere__panel">
          <div className="sphere__cats" role="tablist" aria-label={t.sectionTitles.skills}>
            {groups.map((g, i) => (
              <button
                key={g.category}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`sphere__cat${i === active ? " sphere__cat--on" : ""}`}
                style={{ "--tone": TONES[i % TONES.length] }}
                onClick={() => setActive(i)}
              >
                <span className="sphere__swatch" aria-hidden="true" />
                {g.category}
              </button>
            ))}
          </div>

          <div className="sphere__detail" role="tabpanel" key={active} style={{ "--tone": TONES[active % TONES.length] }}>
            {skill && (
              <div className="sphere__filter" data-skill-keep="">
                <span>{t.skillsUi.filterLabel}</span>
                <strong>{skill}</strong>
                <button type="button" onClick={onClearSkill} aria-label={t.skillsUi.clearFilter}>✕</button>
              </div>
            )}
            <p className="sphere__title" style={{ "--tone": TONES[active % TONES.length] }}>{group.category}</p>
            <p className="sphere__note">{group.note}</p>
            <ul className="sphere__core" aria-label={t.skillsUi.coreLabel}>
              {group.core.map((item) => <li key={item} className={skill === item ? "is-picked" : undefined}>{item}</li>)}
            </ul>
            {group.items.length > 0 && (
              <p className="sphere__more">
                <span>{t.skillsUi.moreLabel}:</span>{" "}
                {group.items.map((it, k) => (
                  <span key={it} className={skill === it ? "sphere__more-picked" : "sphere__more-item"}>{it}{k < group.items.length - 1 ? ", " : ""}</span>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
