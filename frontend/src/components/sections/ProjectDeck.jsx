import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import ProjectVisual from "../ui/ProjectVisual";
import "./ProjectDeck.css";

// Mazo de proyectos: tarjetas apiladas una detrás de otra.
// - Arrastra la tarjeta de arriba (mouse o dedo) para mandarla al fondo.
// - Botones y flechas del teclado para avanzar/retroceder.
// - Rota sola cada 4.5 s; se pausa al pasar el mouse, al enfocar o fuera de pantalla.
// - Con "reducir movimiento": sin rotación automática ni vuelos, solo cambio de orden.

const AUTO_MS = 4500;
const THROW_PX = 110; // distancia de arrastre para lanzar la tarjeta

// Posición de cada capa del mazo (0 = arriba)
const layer = (depth) => ({
  x: depth * 40,
  y: depth * -26,
  rotation: depth * 6,
  scale: 1 - depth * 0.06,
  opacity: depth > 3 ? 0 : 1 - depth * 0.12,
  zIndex: 10 - depth,
});

export default function ProjectDeck({ embedded = false, focus = null }) {
  const { t } = useI18n();
  const { projects, projectsUi, sectionTitles } = t;
  const [order, setOrder] = useState(() => projects.map((_, i) => i));
  const cardRefs = useRef([]);
  const deckRef = useRef(null);
  const busy = useRef(false);
  const paused = useRef(false);
  const reduce = useRef(false);

  useEffect(() => {
    const base = projects.map((_, i) => i);
    // si el grafo pide un proyecto concreto, ponerlo arriba del mazo
    if (focus != null && focus < base.length) setOrder([...base.slice(focus), ...base.slice(0, focus)]);
    else setOrder(base);
  }, [projects, focus]);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Coloca cada tarjeta según su profundidad en el mazo
  useLayoutEffect(() => {
    order.forEach((projectIndex, depth) => {
      const el = cardRefs.current[projectIndex];
      if (!el) return;
      const target = layer(depth);
      if (reduce.current) gsap.set(el, target);
      else gsap.to(el, { ...target, duration: 0.6, ease: "expo.out", overwrite: "auto" });
    });
  }, [order]);

  // Lleva la tarjeta de arriba al fondo, con un pequeño vuelo hacia `dir`
  const next = useCallback((dir = 1) => {
    if (busy.current) return;
    const topIndex = order[0];
    const el = cardRefs.current[topIndex];
    if (!el || reduce.current) {
      setOrder((o) => [...o.slice(1), o[0]]);
      return;
    }
    busy.current = true;
    gsap.to(el, {
      x: dir * 420,
      y: 40,
      rotation: dir * 18,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(el, { zIndex: 0 });
        setOrder((o) => [...o.slice(1), o[0]]);
        busy.current = false;
      },
    });
  }, [order]);

  const prev = useCallback(() => {
    if (busy.current) return;
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  }, []);

  // Rotación automática (solo visible en pantalla y sin interacción)
  useEffect(() => {
    if (reduce.current) return undefined;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    if (deckRef.current) io.observe(deckRef.current);
    const id = setInterval(() => {
      if (visible && !paused.current && !document.hidden) next(1);
    }, AUTO_MS);
    return () => { clearInterval(id); io.disconnect(); };
  }, [next]);

  // Arrastre de la tarjeta superior
  const drag = useRef(null);
  const onPointerDown = (e, projectIndex) => {
    if (projectIndex !== order[0] || busy.current) return;
    const el = cardRefs.current[projectIndex];
    drag.current = { startX: e.clientX, startY: e.clientY, el, moved: false };
    el.setPointerCapture(e.pointerId);
    paused.current = true;
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > 4) d.moved = true;
    gsap.set(d.el, { x: dx, y: dy * 0.3, rotation: dx * 0.06 });
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    paused.current = false;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > THROW_PX) next(Math.sign(dx));
    else gsap.to(d.el, { ...layer(0), duration: 0.5, ease: "elastic.out(1, 0.6)" });
  };

  // Inclinación 3D que sigue al mouse sobre la tarjeta superior
  const onTilt = (e, projectIndex) => {
    if (drag.current || projectIndex !== order[0] || reduce.current) return;
    const el = cardRefs.current[projectIndex];
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotationY: px * 12, rotationX: -py * 10, duration: 0.4, ease: "power2.out" });
  };
  const onTiltLeave = (projectIndex) => {
    const el = cardRefs.current[projectIndex];
    if (el) gsap.to(el, { rotationY: 0, rotationX: 0, duration: 0.5, ease: "power2.out" });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };

  const current = projects[order[0]];

  return (
    <section id={embedded ? undefined : "proyectos"} className="section deck-section">
      {!embedded && <SectionHeading index="01" title={sectionTitles.projects} />}

      <div className="deck-layout">
        <div
          className="deck"
          ref={deckRef}
          role="region"
          aria-roledescription="carrusel"
          aria-label={sectionTitles.projects}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => { paused.current = true; }}
          onMouseLeave={() => { paused.current = false; }}
          onFocus={() => { paused.current = true; }}
          onBlur={() => { paused.current = false; }}
        >
          {projects.map((project, i) => {
            const isTop = order[0] === i;
            return (
              <article
                key={project.id}
                ref={(el) => { cardRefs.current[i] = el; }}
                className={`deck__card${isTop ? " deck__card--top" : ""}`}
                aria-hidden={!isTop}
                onPointerDown={(e) => onPointerDown(e, i)}
                onPointerMove={(e) => { onPointerMove(e); onTilt(e, i); }}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onMouseLeave={() => onTiltLeave(i)}
              >
                <div className={`deck__visual project-card__visual--${project.visual}`}>
                  {project.image ? <img src={project.image} alt="" draggable="false" /> : <ProjectVisual type={project.visual} />}
                </div>
                <div className="deck__body">
                  <span className="deck__period">{project.period}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary || project.description}</p>
                  <p className="deck__tags">{project.tags.join(" / ")}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="deck__side">
          <p className="deck__count" aria-live="polite">
            <span>{String(order[0] + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
            <span className="sr-only"> — {current?.title}</span>
          </p>
          <p className="deck__hint">{projectsUi.deckHint}</p>
          <div className="deck__controls">
            <button type="button" className="deck__btn" onClick={prev} aria-label={projectsUi.prevLabel}>←</button>
            <button type="button" className="deck__btn" onClick={() => next(1)} aria-label={projectsUi.nextLabel}>→</button>
          </div>
          <Link to="/proyectos" className="featured__all" onClick={() => window.scrollTo({ top: 0 })}>
            {projectsUi.seeAllLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
