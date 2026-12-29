import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import { useGraphSpy } from "../../hooks/useGraphSpy";
import SectionHeading from "../ui/SectionHeading";
import "./Research.css";

// Investigación: un logro destacado arriba, filtros por tipo y tarjetas con
// lugar y fecha a la vista. El logro que se lee enciende su nodo en el grafo. Si un logro sale de un proyecto, la tarjeta lleva
// a ese proyecto dentro del grafo.
const TYPE_TONES = ["var(--accent-sky)", "var(--accent-orange)", "#8be0c0", "#c3b6ff", "var(--tone-warm)", "var(--tone-pink)"];

export default function Research({ embedded = false, request = null, onActive, wheelRef, onOpen }) {
  const { t } = useI18n();
  const items = t.research;
  const types = useMemo(() => [...new Set(items.map((r) => r.type))], [items]);
  const [filter, setFilter] = useState(null);
  const listRef = useRef(null);

  // proyecto relacionado con cada logro (según projects[].research)
  const projectFor = useMemo(() => {
    const map = {};
    t.projects.forEach((p, pi) => (p.research || []).forEach((ri) => { map[ri] = pi; }));
    return map;
  }, [t.projects]);

  useEffect(() => {
    if (request?.index != null) setFilter(null);
  }, [request]);
  const active = useGraphSpy(listRef, { request, onActive, wheelRef, key: filter });

  const tone = (type) => TYPE_TONES[types.indexOf(type) % TYPE_TONES.length];
  const [featured, ...rest] = items.map((r, i) => ({ ...r, i }));
  const visible = (filter ? [featured, ...rest].filter((r) => r.type === filter) : rest);

  const card = (r, big = false) => {
    const pi = projectFor[r.i];
    return (
      <li
        key={r.i}
        data-index={r.i}
        className={`rs__card${big ? " rs__card--featured" : ""}${active === r.i ? " rs__card--focus" : ""}`}
        style={{ "--tone": tone(r.type) }}
      >
        <div className="rs__top">
          <span className="rs__type"><span className="rs__dot" />{r.type}</span>
          <span className="rs__date">{r.date}</span>
        </div>
        <p className="rs__title">{r.title}</p>
        <p className="rs__venue">{r.venue}{r.place ? ` · ${r.place}` : ""}</p>
        {r.url && (
          <a className="rs__link rs__link--out" href={r.url} target="_blank" rel="noreferrer">
            {t.researchUi.linkCta} ↗
          </a>
        )}
        {pi != null && onOpen && (
          <button type="button" className="rs__link" onClick={() => onOpen("proyectos", pi)}>
            {t.researchUi.projectCta}: {t.projects[pi].title.split(" — ")[0]} →
          </button>
        )}
      </li>
    );
  };

  return (
    <section id={embedded ? undefined : "investigacion"} className="section rs">
      {!embedded && <SectionHeading index="04" title={t.sectionTitles.research} />}

      <div className="rs__filters" role="group" aria-label={t.sectionTitles.research}>
        {[null, ...types].map((ty) => (
          <button
            key={ty || "all"}
            type="button"
            aria-pressed={filter === ty}
            className={`rs__filter${filter === ty ? " rs__filter--on" : ""}`}
            style={ty ? { "--tone": tone(ty) } : undefined}
            onClick={() => setFilter(ty)}
          >
            {ty ? <span className="rs__dot" /> : null}
            {ty || t.researchUi.allLabel}
          </button>
        ))}
      </div>

      <ul className="rs__list" ref={listRef}>
        {!filter && card(featured, true)}
        {visible.map((r) => card(r))}
      </ul>
    </section>
  );
}
