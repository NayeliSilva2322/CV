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

export default function SkillSphere({ embedded = false, focus = null, skill = null, related = [], onPickSkill, onClearSkill, onOpen }) {
  const { t } = useI18n();
  const groups = t.skillGroups;
  const [active, setActive] = useState(focus ?? 0);
  useEffect(() => { if (focus != null) setActive(focus); }, [focus]);
  // Al elegir una herramienta, mostrar su categoría
  useEffect(() => {
    if (!skill) return;
    const gi = groups.findIndex((g) => [...g.core, ...g.items].some((x) => x.toLowerCase() === skill.toLowerCase()));
    if (gi >= 0) setActive(gi);
  }, [skill, groups]);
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

    const render = () => {
      const radius = Math.min(stage.clientWidth, stage.clientHeight) * 0.44;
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
        el.style.transform = `translate(-50%, -50%) translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.08 + depth * depth * 0.92).toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const loop = () => {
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
      dragging = true;
      downAt = { x: e.clientX, y: e.clientY, target: e.target };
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
      // un toque sin arrastre sobre una herramienta la selecciona
      if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 5) {
        const tag = downAt.target.closest?.(".sphere__tag");
        if (tag) pickRef.current?.(tag.dataset.label);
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
        <div className="sphere" ref={stageRef} aria-hidden="true">
          {tags.map((tag, i) => (
            <span
              key={`${tag.label}-${i}`}
              ref={(el) => { tagRefs.current[i] = el; }}
              data-label={tag.label}
              className={`sphere__tag${tag.gi === active ? " sphere__tag--on" : ""}${tag.core ? " sphere__tag--core" : ""}${skill && tag.label.toLowerCase() === skill.toLowerCase() ? " sphere__tag--picked" : ""}`}
              style={{ "--tone": TONES[tag.gi % TONES.length] }}
            >
              {tag.label}
            </span>
          ))}
          <p className="sphere__hint">{t.skillsUi.dragHint}</p>
        </div>

        <div className="sphere__panel">
          {onPickSkill && (
            <div className={`sphere__related${skill ? " sphere__related--on" : ""}`} aria-live="polite">
              {skill ? (
                <>
                  <div className="sphere__related-head">
                    <p><span>{t.skillsUi.relatedTitle}</span> <strong>{skill}</strong></p>
                    <button type="button" className="sphere__clear" onClick={onClearSkill}>{t.skillsUi.clearFilter}</button>
                  </div>
                  {related.length ? (
                    <ul className="sphere__links">
                      {related.map((r) => (
                        <li key={`${r.hub}-${r.index}`}>
                          <button type="button" onClick={() => onOpen?.(r.hub, r.index)}>
                            <span className="sphere__link-hub">{t.nav.find((n) => n.id === r.hub)?.label}</span>
                            {r.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="sphere__none">{t.skillsUi.noRelated}</p>
                  )}
                </>
              ) : (
                <p className="sphere__none">{t.skillsUi.pickHint}</p>
              )}
            </div>
          )}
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
            <p className="sphere__title" style={{ "--tone": TONES[active % TONES.length] }}>{group.category}</p>
            <p className="sphere__note">{group.note}</p>
            <ul className="sphere__core" aria-label={t.skillsUi.coreLabel}>
              {group.core.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className={`sphere__pick${skill === item ? " sphere__pick--on" : ""}`}
                    aria-pressed={skill === item}
                    onClick={() => onPickSkill?.(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
            {group.items.length > 0 && (
              <p className="sphere__more">
                <span>{t.skillsUi.moreLabel}:</span> {group.items.join(", ")}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
