import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useI18n } from "../../i18n";
import ProjectVisual from "../ui/ProjectVisual";
import "./ProjectGallery.css";

// Proyectos como galería conectada con el grafo (los nodos son el índice):
// - Vista Scroll: carrete de imágenes (la activa grande, las demás se reducen con
//   la distancia) y ficha a la derecha. Al avanzar, el grafo gira y enciende el
//   nodo del proyecto; tocar un nodo lleva el carrete a ese proyecto.
// - Vista Grid: mosaico con todos los proyectos.
// - Detalle: la imagen elegida viaja hasta la cabecera del proyecto.
// - En una columna (celular, tablet o panel angosto) es una lista vertical.
// - Con "reducir movimiento": sin inercia ni viajes de imágenes.

const ACCENTS = { radar: "#ff4f93", space: "#a48bff", legal: "#ff8f5c", agent: "#3ddc97", shield: "#ff74aa", people: "#ff9e6b", wave: "#8be0c0", chart: "#ffbf47" };
const accentOf = (p) => ({ "--accent": ACCENTS[p.visual] || "#ff4f93" });
const SCALES = [1, 0.66, 0.34, 0.2]; // tamaño según la distancia al centro
const GAP = 16;
const RATIO = 1.6;
const FOLLOW = 0.16; // cuánto se acerca el carrete al scroll en cada cuadro
const VIEW_KEY = "portfolio-projects-view";

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const pad = (n) => String(n).padStart(2, "0");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const shortTitle = (p) => p.title.split(" — ")[0].split(" con ")[0].split(" with ")[0];

function scaleAt(distance) {
  const d = Math.min(Math.abs(distance), SCALES.length - 1);
  const i = Math.floor(d);
  const nextScale = SCALES[Math.min(i + 1, SCALES.length - 1)];
  return SCALES[i] + (nextScale - SCALES[i]) * (d - i);
}

function readView() {
  try { return window.localStorage.getItem(VIEW_KEY) === "grid" ? "grid" : "scroll"; } catch { return "scroll"; }
}

function Shot({ project: p, index, alt = "", badge = true }) {
  return (
    <span className={`pg__shot project-card__visual--${p.visual}`} data-shot={index}>
      {p.image ? (
        <img
          src={p.image}
          alt={alt}
          draggable="false"
          className={p.imageFit === "contain" ? "is-contain" : undefined}
          style={p.imageBg ? { background: p.imageBg } : undefined}
        />
      ) : (
        <ProjectVisual type={p.visual} />
      )}
      {badge && <span className="pg__index">{pad(index + 1)}</span>}
    </span>
  );
}

function RepoLink({ project: p, ui }) {
  const href = p.github || p.link;
  return href
    ? <a className="pg__link" href={href} target="_blank" rel="noreferrer">GitHub ↗</a>
    : <span className="pg__private">{ui.githubDisabledLabel}</span>;
}

// `request` llega desde el grafo: { index, open, id }. `onProgress(pos)` y
// `onActive(i)` le devuelven por dónde va el carrete. `wheelRef` recibe la rueda
// del mouse cuando el cursor está sobre el grafo.
export default function ProjectGallery({ request = null, onProgress, onActive, wheelRef, onOpen }) {
  const { t } = useI18n();
  const { projects, projectsUi: ui } = t;
  const count = projects.length;

  const [view, setView] = useState(readView);
  const [detail, setDetail] = useState(request?.open ? request.index : null);
  const [active, setActive] = useState(request?.index ?? 0);
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 900px)").matches);

  const rootRef = useRef(null);
  const scrollerRef = useRef(null);
  const frameRefs = useRef([]);
  const activeRef = useRef(active);
  const before = useRef(null); // posición de las imágenes antes de cambiar de vista

  const reel = view === "scroll" && !compact && detail == null;

  // Una columna: pantalla angosta (la página hace scroll) o panel angosto
  useLayoutEffect(() => {
    const root = rootRef.current;
    const mq = window.matchMedia("(max-width: 900px)");
    const fit = () => { if (root.clientWidth) setCompact(mq.matches || root.clientWidth < 380); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    mq.addEventListener("change", fit);
    return () => { ro.disconnect(); mq.removeEventListener("change", fit); };
  }, []);

  const mark = useCallback((i) => { activeRef.current = i; setActive(i); }, []);

  // El nodo encendido en el grafo es siempre el proyecto activo
  useEffect(() => { onActive?.(active); }, [active, onActive]);
  useEffect(() => { if (!reel) onProgress?.(active, true); }, [reel, active, onProgress]);

  const capture = useCallback(() => {
    const box = rootRef.current.getBoundingClientRect();
    const rects = {};
    rootRef.current.querySelectorAll("[data-shot]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width && r.bottom > box.top && r.top < box.bottom) rects[el.dataset.shot] = r;
    });
    before.current = rects;
  }, []);

  const openDetail = useCallback((i) => { capture(); mark(i); setDetail(i); }, [capture, mark]);
  const closeDetail = () => { capture(); setDetail(null); };
  const changeView = (v) => {
    if (v === view) return;
    capture();
    setView(v);
    try { window.localStorage.setItem(VIEW_KEY, v); } catch { /* sin almacenamiento: solo esta visita */ }
  };

  // ---- Carrete: el scroll marca la meta y las imágenes la siguen con inercia ----
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!reel || !scroller) return undefined;
    const frames = frameRefs.current.slice(0, count);
    let raf = 0;
    let pos = activeRef.current;
    const step = () => scroller.clientHeight * 0.5;
    const target = () => clamp(scroller.scrollTop / step(), 0, count - 1);

    const draw = () => {
      const W = scroller.clientWidth;
      const H = scroller.clientHeight;
      const base = Math.max(160, Math.min(W - 40, H * (W < 600 && scroller.parentElement.clientWidth < 600 ? 0.64 : 0.5) * RATIO));
      const w = frames.map((_, i) => base * scaleAt(i - pos));
      const h = w.map((v) => v / RATIO);
      const y = [0];
      for (let i = 1; i < count; i += 1) y[i] = y[i - 1] + (h[i - 1] + h[i]) / 2 + GAP;
      const a = Math.floor(pos);
      const b = Math.min(a + 1, count - 1);
      const center = y[a] + (y[b] - y[a]) * (pos - a);
      frames.forEach((el, i) => {
        if (!el) return;
        const top = H / 2 + y[i] - center - h[i] / 2;
        const seen = top < H + 40 && top + h[i] > -40;
        el.style.visibility = seen ? "" : "hidden";
        if (!seen) return;
        el.style.width = `${w[i]}px`;
        el.style.height = `${h[i]}px`;
        el.style.transform = `translate3d(${(W - w[i]) / 2}px, ${top}px, 0)`;
      });
      onProgress?.(pos);
      const now = Math.round(pos);
      if (now !== activeRef.current) mark(now);
    };
    const tick = () => {
      const goal = target();
      const left = goal - pos;
      const done = reduced() || Math.abs(left) < 0.002;
      pos = done ? goal : pos + left * FOLLOW;
      draw();
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    // Al soltar, el carrete termina en un proyecto, en la dirección del scroll
    let rest = activeRef.current;
    let idle = 0;
    const settle = () => {
      const now = target();
      const moved = now - rest;
      if (Math.abs(moved) < 0.2) { /* roce: vuelve al mismo */ }
      else rest = clamp(moved > 0 ? Math.ceil(now - 0.2) : Math.floor(now + 0.2), 0, count - 1);
      const top = rest * step();
      if (Math.abs(scroller.scrollTop - top) > 1) scroller.scrollTop = top;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
      clearTimeout(idle);
      idle = setTimeout(settle, 160);
    };
    // Al montar o cambiar de tamaño, el proyecto activo se queda en el centro
    const place = () => {
      const i = activeRef.current;
      rest = i;
      scroller.scrollTop = i * step();
      pos = i;
      draw();
    };
    place();
    let height = scroller.clientHeight;
    let width = scroller.clientWidth;
    const ro = new ResizeObserver(() => {
      if (scroller.clientHeight === height && scroller.clientWidth === width) return;
      height = scroller.clientHeight;
      width = scroller.clientWidth;
      place();
    });
    ro.observe(scroller);
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(idle); ro.disconnect(); scroller.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [reel, count, mark, onProgress]);

  const goTo = useCallback((i) => {
    const s = scrollerRef.current;
    if (s) s.scrollTop = clamp(i, 0, count - 1) * s.clientHeight * 0.5;
  }, [count]);

  // La rueda sobre el grafo también mueve el carrete
  useEffect(() => {
    if (!wheelRef || !reel) return undefined;
    wheelRef.current = (delta) => { if (scrollerRef.current) scrollerRef.current.scrollTop += delta; };
    return () => { wheelRef.current = null; };
  }, [reel, wheelRef]);

  const itemOf = (i) => rootRef.current.querySelector(`[data-shot="${i}"]`)?.closest("li");

  // Un nodo lleva a su proyecto; si ya está activo (o hay un detalle abierto), abre su detalle
  const lastRequest = useRef(request?.id);
  useEffect(() => {
    if (!request || request.id === lastRequest.current) return;
    lastRequest.current = request.id;
    const i = request.index;
    if (i == null) { if (detail != null) closeDetail(); return; }
    if (i >= count) return;
    if (detail != null) { before.current = null; mark(i); setDetail(i); return; }
    if (request.open || i === activeRef.current) { openDetail(i); return; }
    if (reel) { goTo(i); return; }
    mark(i);
    itemOf(i)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  // En lista: el proyecto que pasa por el centro de la pantalla enciende su nodo
  useEffect(() => {
    if (reel || view !== "scroll" || detail != null) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) mark(Number(e.target.dataset.item)); });
    }, { rootMargin: "-45% 0px -54% 0px" });
    rootRef.current.querySelectorAll("[data-item]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reel, view, detail, count, mark]);

  const pick = (i) => (reel && i !== activeRef.current ? goTo(i) : openDetail(i));

  const onKeyDown = (e) => {
    if (!reel || e.metaKey || e.ctrlKey || e.altKey) return;
    const dir = { ArrowDown: 1, ArrowUp: -1, j: 1, k: -1 }[e.key];
    if (dir) { e.preventDefault(); goTo(activeRef.current + dir); }
    else if (e.key === "Enter" && e.target === scrollerRef.current) openDetail(activeRef.current);
  };

  // ---- Las imágenes viajan de una vista a la otra ----
  const mounted = useRef(false);
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!mounted.current) { mounted.current = true; return undefined; }
    const from = before.current;
    before.current = null;

    if (detail != null) {
      root.querySelector(".pg__detail")?.scrollTo(0, 0);
      if (compact && root.getBoundingClientRect().top < 0) root.closest(".gx__panel")?.scrollIntoView({ behavior: "instant", block: "start" });
      root.querySelector(".pg__back")?.focus({ preventScroll: true });
    } else if (!reel && from) {
      root.querySelector(`[data-shot="${activeRef.current}"]`)?.scrollIntoView({ behavior: "instant", block: "center" });
    } else if (from) {
      scrollerRef.current?.focus({ preventScroll: true });
    }
    if (!from || reduced()) return undefined;

    const ctx = gsap.context(() => {
      root.querySelectorAll("[data-shot]").forEach((el) => {
        const a = from[el.dataset.shot];
        const b = el.getBoundingClientRect();
        if (a && b.width) {
          gsap.fromTo(el,
            { x: a.left - b.left, y: a.top - b.top, scale: a.width / b.width, transformOrigin: "0 0" },
            { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power3.inOut", clearProps: "transform,transformOrigin" });
        } else {
          gsap.from(el, { opacity: 0, duration: 0.4, delay: 0.2, clearProps: "opacity" });
        }
      });
      const text = root.querySelectorAll("[data-fade]");
      if (text.length) gsap.from(text, { opacity: 0, duration: 0.35, delay: 0.25, clearProps: "opacity" });
    }, root);
    return () => ctx.revert();
    // solo al cambiar de vista; el tamaño no dispara viajes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, detail]);

  const isDetail = detail != null && projects[detail];

  return (
    <section className={`section pg${compact ? " pg--compact" : ""}`} ref={rootRef} style={{ "--n": count }}>
      {isDetail ? (
        <ProjectDetail
          key={projects[detail].id}
          project={projects[detail]}
          index={detail}
          ui={ui}
          research={t.research}
          onBack={closeDetail}
          onOpen={onOpen}
        />
      ) : (
        <>
          {reel && (
            <div className="pg__stage">
              <div className="pg__scroller" ref={scrollerRef} tabIndex={0} role="region" aria-label={t.sectionTitles.projects} onKeyDown={onKeyDown}>
                <div className="pg__track">
                  <ol className="pg__reel">
                    {projects.map((p, i) => (
                      <li key={p.id} className={`pg__frame${i === active ? " is-on" : ""}`} style={accentOf(p)} ref={(el) => { frameRefs.current[i] = el; }}>
                        <button type="button" tabIndex={-1} onClick={() => pick(i)} aria-label={p.title}>
                          <Shot project={p} index={i} />
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="pg__captions" data-fade>
                {projects.map((p, i) => (
                  <div key={p.id} className={`pg__caption${i === active ? " is-on" : ""}`} style={accentOf(p)} aria-hidden={i !== active}>
                    <Info project={p} ui={ui} onDetails={() => openDetail(i)} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {!reel && view === "scroll" && (
            <ol className="pg__list">
              {projects.map((p, i) => (
                <li key={p.id} data-item={i} style={accentOf(p)}>
                  <button type="button" className="pg__open" onClick={() => openDetail(i)} aria-label={`${ui.detailsLabel}: ${p.title}`}>
                    <Shot project={p} index={i} />
                  </button>
                  <Info project={p} ui={ui} onDetails={() => openDetail(i)} />
                </li>
              ))}
            </ol>
          )}

          {view === "grid" && (
            <ol className="pg__tiles">
              {projects.map((p, i) => (
                <li key={p.id} style={accentOf(p)} className={i === active ? "is-on" : undefined}>
                  <button type="button" className="pg__open" onClick={() => openDetail(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") mark(i); }} onFocus={() => mark(i)}>
                    <Shot project={p} index={i} />
                    <span className="pg__tile-name" data-fade>{shortTitle(p)}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}

          <div className="pg__foot">
            <span className="pg__count">{pad(active + 1)} / {pad(count)}</span>
            <div className="pg__switch" role="group" aria-label={ui.viewLabel}>
              {["scroll", "grid"].map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => changeView(v)}>{v === "scroll" ? "Scroll" : "Grid"}</button>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function Info({ project: p, ui, onDetails }) {
  return (
    <div className="pg__info">
      {p.period && <span className="pg__period">{p.period}</span>}
      <h3>{p.title}</h3>
      <p className="pg__desc">{p.summary}</p>
      <ul className="pg__chips">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      <div className="pg__actions">
        <button type="button" className="pg__details" onClick={onDetails}>{ui.detailsLabel}</button>
        <RepoLink project={p} ui={ui} />
      </div>
    </div>
  );
}

// Vista de detalle: el reto, cómo se resolvió, resultados y tecnologías.
// Las tecnologías llevan a Skills filtrado; la investigación, a su tarjeta.
function ProjectDetail({ project: p, index, ui, research, onBack, onOpen }) {
  const d = p.details || {};
  return (
    <article className="pd pg__detail" style={accentOf(p)}>
      <button type="button" className="pd__back pg__back" onClick={onBack}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {ui.backToDeck}
      </button>
      <div className="pg__top">
        <div className="pg__hero"><Shot project={p} index={index} alt={p.title} badge={false} /></div>
      <header className="pd__block" data-fade>
        {p.period && <span className="pd__period">{p.period}</span>}
        <h3 className="pd__title">{p.title}</h3>
        <p className="pd__summary">{p.summary}</p>
      </header>
      </div>
      {d.problem && (
        <section className="pd__block" data-fade>
          <h4>{ui.problemLabel}</h4>
          <p>{d.problem}</p>
        </section>
      )}
      {d.approach?.length > 0 && (
        <section className="pd__block" data-fade>
          <h4>{ui.approachLabel}</h4>
          <ul className="pd__list">{d.approach.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      )}
      {d.results?.length > 0 && (
        <section className="pd__block" data-fade>
          <h4>{ui.resultsLabel}</h4>
          <ul className="pd__list pd__list--results">{d.results.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      )}
      {p.skills?.length > 0 && (
        <section className="pd__block" data-fade>
          <h4>{ui.stackLabel}</h4>
          <div className="pd__skills">
            {p.skills.map((s) => (
              <span key={s} className="pd__skill">{s}</span>
            ))}
          </div>
        </section>
      )}
      <div className="pd__block pd__actions" data-fade>
        {(p.github || p.link) ? (
          <a className="pd__cta" href={p.github || p.link} target="_blank" rel="noreferrer">{ui.githubCta} ↗</a>
        ) : (
          <span className="pd__private">{ui.githubDisabledLabel}</span>
        )}
        {p.research?.map((ri) => research[ri] && (
          <button type="button" key={ri} className="pd__ghost" onClick={() => onOpen?.("investigacion", ri)}>
            {ui.researchCta}: {research[ri].venue.split(" — ")[0]}
          </button>
        ))}
      </div>
    </article>
  );
}
