import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useI18n } from "../../i18n";
import ProjectVisual from "../ui/ProjectVisual";
import "./ProjectDeck.css";

// Proyectos como mazo de tarjetas apiladas, con navegación tipo "historias":
// - Cada proyecto tiene un segmento abajo que se llena mientras está al frente;
//   al completarse, el mazo rota solo. Tocar un segmento lleva a ese proyecto.
// - La tarjeta de arriba se arrastra hacia un lado para pasar a la siguiente
//   y se inclina en 3D con el mouse. También hay flechas y teclado (← →).
// - Pausa al pasar el mouse, al enfocar, al arrastrar o fuera de pantalla.
// - Con "reducir movimiento": sin rotación automática ni vuelos.

const AUTO_S = 6;
const THROW_PX = 110;
const ACCENTS = { radar: "#22c3ff", space: "#a48bff", legal: "#ff9d4d" };

const layer = (depth) => ({
  x: depth * 34,
  y: depth * -22,
  rotation: depth * 5,
  scale: 1 - depth * 0.06,
  opacity: depth > 3 ? 0 : 1 - depth * 0.15,
  zIndex: 10 - depth,
});

export default function ProjectDeck({ focus = null }) {
  const { t } = useI18n();
  const { projects, projectsUi } = t;
  const [order, setOrder] = useState(() => projects.map((_, i) => i));
  const cardRefs = useRef([]);
  const fillRefs = useRef([]);
  const deckRef = useRef(null);
  const busy = useRef(false);
  const pauses = useRef(new Set());
  const timer = useRef(null);
  const reduce = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const rotateTo = useCallback((index) => {
    setOrder((o) => {
      const base = o.slice().sort((a, b) => a - b);
      const k = base.indexOf(index);
      return [...base.slice(k), ...base.slice(0, k)];
    });
  }, []);

  useEffect(() => {
    if (focus != null && focus < projects.length) rotateTo(focus);
    else setOrder(projects.map((_, i) => i));
  }, [projects, focus, rotateTo]);

  // Posición de cada tarjeta según su lugar en el mazo
  useLayoutEffect(() => {
    order.forEach((projectIndex, depth) => {
      const el = cardRefs.current[projectIndex];
      if (!el) return;
      if (reduce.current) gsap.set(el, layer(depth));
      else gsap.to(el, { ...layer(depth), rotationX: 0, rotationY: 0, duration: 0.6, ease: "expo.out", overwrite: "auto" });
    });
  }, [order]);

  // Vuelo de la tarjeta superior y cambio de orden
  const go = useCallback((targetIndex, dir = 1) => {
    if (busy.current) return;
    const topIndex = order[0];
    if (targetIndex === topIndex) return;
    const el = cardRefs.current[topIndex];
    if (!el || reduce.current) { rotateTo(targetIndex); return; }
    busy.current = true;
    gsap.to(el, {
      x: dir * 380, y: 30, rotation: dir * 16, opacity: 0, duration: 0.32, ease: "power2.in",
      onComplete: () => { gsap.set(el, { zIndex: 0 }); rotateTo(targetIndex); busy.current = false; },
    });
  }, [order, rotateTo]);

  const next = useCallback((dir = 1) => {
    const n = projects.length;
    go((order[0] + (dir > 0 ? 1 : n - 1)) % n, dir);
  }, [go, order, projects.length]);

  // Barra de progreso del proyecto activo (avanza sola)
  useEffect(() => {
    fillRefs.current.forEach((f) => f && gsap.set(f, { scaleX: 0 }));
    const fill = fillRefs.current[order[0]];
    if (!fill) return undefined;
    if (reduce.current) { gsap.set(fill, { scaleX: 1 }); return undefined; }
    timer.current = gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: AUTO_S, ease: "none", onComplete: () => next(1) });
    if (pauses.current.size) timer.current.pause();
    return () => timer.current?.kill();
  }, [order, next]);

  const pause = (why) => { pauses.current.add(why); timer.current?.pause(); };
  const resume = (why) => { pauses.current.delete(why); if (!pauses.current.size) timer.current?.resume(); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? resume("view") : pause("view")), { threshold: 0.3 });
    if (deckRef.current) io.observe(deckRef.current);
    return () => io.disconnect();
  }, []);

  // Arrastre de la tarjeta superior + inclinación 3D con el mouse
  const drag = useRef(null);
  const onPointerDown = (e, i) => {
    if (i !== order[0] || busy.current) return;
    drag.current = { x: e.clientX, y: e.clientY, el: cardRefs.current[i] };
    e.currentTarget.setPointerCapture(e.pointerId);
    pause("drag");
  };
  const onPointerMove = (e, i) => {
    const d = drag.current;
    if (d) {
      const dx = e.clientX - d.x;
      gsap.set(d.el, { x: dx, y: (e.clientY - d.y) * 0.3, rotation: dx * 0.06 });
      return;
    }
    if (i !== order[0] || reduce.current || e.pointerType !== "mouse") return;
    const el = cardRefs.current[i];
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 10,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8,
      transformPerspective: 900, duration: 0.4, ease: "power2.out",
    });
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    resume("drag");
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > THROW_PX) next(Math.sign(dx));
    else gsap.to(d.el, { ...layer(0), duration: 0.5, ease: "elastic.out(1, 0.6)" });
  };
  const onLeave = (i) => {
    const el = cardRefs.current[i];
    if (el && !drag.current) gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.5, ease: "power2.out" });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); next(-1); }
  };

  return (
    <section className="section deck-section">
      <div
        className="deck"
        ref={deckRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label={t.sectionTitles.projects}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => pause("hover")}
        onMouseLeave={() => resume("hover")}
        onFocus={() => pause("focus")}
        onBlur={() => resume("focus")}
      >
        {projects.map((p, i) => {
          const isTop = order[0] === i;
          const accent = ACCENTS[p.visual] || "#22c3ff";
          const link = p.link || p.github;
          return (
            <article
              key={p.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`deck__card${isTop ? " deck__card--top" : ""}`}
              style={{ "--accent": accent }}
              aria-hidden={!isTop}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={(e) => onPointerMove(e, i)}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onMouseLeave={() => onLeave(i)}
            >
              <div className={`deck__visual project-card__visual--${p.visual}`}>
                {p.image ? <img src={p.image} alt="" draggable="false" /> : <ProjectVisual type={p.visual} />}
                <span className="deck__index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="deck__body">
                <span className="deck__period">{p.period}</span>
                <h3>{p.title}</h3>
                <p className="deck__desc">{p.description}</p>
                <ul className="deck__chips">
                  {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="deck__foot">
                  {link ? (
                    <a href={link} target="_blank" rel="noreferrer" className="deck__link" tabIndex={isTop ? 0 : -1}>
                      {projectsUi.exploreLabel}
                    </a>
                  ) : (
                    <span className="deck__private">{projectsUi.githubDisabledLabel}</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="deck__nav">
        <button type="button" className="deck__btn" onClick={() => next(-1)} aria-label={projectsUi.prevLabel}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <ol className="deck__stories">
          {projects.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                className={`deck__story${order[0] === i ? " deck__story--on" : ""}`}
                style={{ "--accent": ACCENTS[p.visual] || "#22c3ff" }}
                aria-current={order[0] === i}
                onClick={() => go(i, i > order[0] ? 1 : -1)}
              >
                <span className="deck__bar"><span ref={(el) => { fillRefs.current[i] = el; }} /></span>
                <span className="deck__story-title">{p.title.split(" — ")[0]}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="deck__btn" onClick={() => next(1)} aria-label={projectsUi.nextLabel}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <p className="deck__hint">{projectsUi.deckHint}</p>
    </section>
  );
}
