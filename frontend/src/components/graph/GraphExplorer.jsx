import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { useI18n } from "../../i18n";
import ProjectGallery from "../sections/ProjectGallery";
import Experience from "../sections/Experience";
import SkillSphere from "../sections/SkillSphere";
import Research from "../sections/Research";
import About from "../sections/About";
import Volunteering from "../sections/Volunteering";
import ContactCV from "../sections/ContactCV";
import GraphStage from "./GraphStage";
import { HUB_IDS, announceHub } from "./graphNav";
import { buildLinks } from "./graphLinks";
import "./GraphExplorer.css";

// Pantalla 2: el grafo es el centro y todo lo demás aparece al presionar.
// - Reposo: la nube completa del perfil, con Cyndi al medio.
// - Un tema o una rama: el grafo se acerca, se ven sus conexiones y entra el
//   panel con su contenido interactivo. El panel y el grafo se mueven juntos.
// - Buscador: el propio grafo es la lista de resultados.
// - Escape cierra una capa por vez: panel, buscador y, al final, la pantalla.

// Temas cuyo panel avisa qué rama se está leyendo
const LINKED = ["proyectos", "experiencia", "skills", "investigacion", "voluntariado", "sobre-mi"];

const PANELS = {
  proyectos: ProjectGallery,
  experiencia: Experience,
  skills: SkillSphere,
  investigacion: Research,
  voluntariado: Volunteering,
  "sobre-mi": About,
  contacto: ContactCV,
};

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const oneColumn = () => window.matchMedia("(max-width: 900px)").matches;
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const BACK = "M19 12H5M11 18l-6-6 6-6";
const CLOSE = "M6 6l12 12M18 6L6 18";

export default function GraphExplorer({ active = true, onBack }) {
  const { t, lang } = useI18n();
  const [hub, setHub] = useState(null); // tema abierto; null = grafo completo
  const [shown, setShown] = useState(null); // contenido del panel (sigue mientras se cierra)
  const [focus, setFocus] = useState(null);
  const [request, setRequest] = useState(null);
  const [current, setCurrent] = useState({});
  const [skill, setSkill] = useState(null); // herramienta elegida en la esfera: { label, gi }
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [tint, setTint] = useState(false);
  const progress = useRef(0); // por dónde va el panel, para girar el anillo
  const wheelRef = useRef(null);
  const panelRef = useRef(null);
  const rootRef = useRef(null);
  const inputRef = useRef(null);

  // ---- Datos del grafo a partir del contenido del sitio ----
  const graph = useMemo(() => {
    const nav = (id) => t.nav.find((n) => n.id === id)?.label;
    const titles = {
      proyectos: t.sectionTitles.projects,
      experiencia: t.sectionTitles.experience,
      skills: "Skills",
      investigacion: nav("investigacion"),
      voluntariado: nav("voluntariado"),
      "sobre-mi": nav("sobre-mi"),
      contacto: nav("contacto"),
    };
    const leaves = {
      proyectos: t.projects.map((p) => p.title.split(" — ")[0].split(" con ")[0]),
      experiencia: t.experience.map((j) => j.role.split(" — ")[0]),
      skills: t.skillGroups.map((g) => g.category),
      investigacion: t.research.map((r) => r.venue.split(" — ")[0]),
      voluntariado: t.volunteering.map((v) => v.org),
      "sobre-mi": t.about.nodes,
      contacto: ["Email", "LinkedIn", "GitHub"],
    };
    // Texto en el que busca cada rama
    const { profile, about } = t;
    const texts = {
      proyectos: t.projects.map((p) => [p.title, p.summary, ...p.tags, ...(p.skills || [])]),
      experiencia: t.experience.map((j) => [j.role, j.company, ...j.bullets]),
      skills: t.skillGroups.map((g) => [g.category, ...g.core, ...g.items]),
      investigacion: t.research.map((r) => [r.title, r.venue, r.type]),
      voluntariado: t.volunteering.map((v) => [v.org, v.role, v.text]),
      "sobre-mi": [
        [about.intro, ...about.facts.map((f) => f.value), ...profile.traits],
        profile.education.flatMap((e) => [e.title, e.school]),
        profile.certifications.map((c) => c.name),
      ],
      contacto: [[profile.email], [profile.linkedin], [profile.github]],
    };
    const nodes = [{ id: "root", kind: "root", label: profile.name }];
    const edges = [];
    HUB_IDS.forEach((hid) => {
      nodes.push({ id: hid, kind: "hub", hub: hid, label: titles[hid] });
      edges.push({ id: `root-${hid}`, a: "root", b: hid, hub: hid });
      leaves[hid].forEach((label, index) => {
        const id = `${hid}:${index}`;
        const text = plain([titles[hid], label, ...(texts[hid][index] || [])].join(" · "));
        nodes.push({ id, kind: "leaf", hub: hid, index, full: label, label: label.length > 26 ? `${label.slice(0, 25).trimEnd()}…` : label, text });
        edges.push({ id: `${hid}-${id}`, a: hid, b: id, hub: hid });
      });
    });
    return { nodes, edges, titles, leaves, links: buildLinks(t, nodes) };
  }, [t]);

  // La herramienta elegida en Skills se suma como un tercer nivel
  const drawn = useMemo(() => {
    if (!skill || hub !== "skills") return graph;
    const parent = `skills:${skill.gi}`;
    return {
      ...graph,
      nodes: [...graph.nodes, { id: "tool", kind: "tool", hub: "skills", label: skill.label, parent }],
      edges: [...graph.edges, { id: "tool-edge", a: parent, b: "tool", hub: "skills" }],
    };
  }, [graph, skill, hub]);

  // ---- Búsqueda: por comienzo de palabra, sin tildes ----
  const hits = useMemo(() => {
    const words = plain(query.trim()).split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    const tests = words.map((w) => new RegExp(`(?:^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    return new Set(graph.nodes.filter((n) => n.kind === "leaf" && tests.every((re) => re.test(n.text))).map((n) => n.id));
  }, [query, graph]);

  // Primero, los que coinciden por nombre
  const ranked = useMemo(() => {
    if (!hits) return [];
    const q = plain(query.trim());
    return graph.nodes.filter((n) => hits.has(n.id)).sort((a, b) => plain(b.full).includes(q) - plain(a.full).includes(q));
  }, [hits, query, graph]);

  // ---- Abrir y cerrar ----
  const select = useCallback((hubId, leafIndex = null, fromUser = true, open = false) => {
    if (hubId !== "skills") setSkill(null);
    setRequest((r) => ({ index: leafIndex, open, id: (r?.id || 0) + 1 }));
    if (hub !== hubId || !LINKED.includes(hubId)) {
      progress.current = leafIndex ?? 0;
      setFocus(leafIndex);
      setCurrent((c) => ({ ...c, [hubId]: leafIndex ?? 0 }));
    }
    setHub(hubId);
    setShown(hubId);
    announceHub(hubId);
    // En una columna el panel queda debajo del grafo: bajar hasta él
    if (fromUser && oneColumn() && (leafIndex == null || hub !== hubId || hubId === "skills")) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" }), 60);
    }
  }, [hub]);

  const closePanel = useCallback(() => {
    if (hub && panelRef.current?.contains(document.activeElement)) {
      rootRef.current?.querySelector(`.gn[data-id="${hub}"]`)?.focus({ preventScroll: true });
    }
    setSkill(null);
    setHub(null);
    if (oneColumn()) rootRef.current?.closest(".home__graph")?.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  }, [hub]);

  const openSearch = () => { setSearching(true); inputRef.current?.focus(); };
  const closeSearch = useCallback(() => { setSearching(false); setQuery(""); inputRef.current?.blur(); }, []);

  const pick = (n) => {
    if (n.kind === "tool") return;
    if (n.kind === "root") { if (hub) closePanel(); else select("sobre-mi", 0); return; }
    select(n.hub, n.kind === "leaf" ? n.index : null);
  };

  // Al volver al inicio, el grafo queda listo para empezar de nuevo
  useEffect(() => {
    if (active) return undefined;
    const id = setTimeout(() => { setHub(null); setShown(null); setSkill(null); setSearching(false); setQuery(""); }, 900);
    return () => clearTimeout(id);
  }, [active]);

  // ---- El panel mueve el grafo ----
  const onProgress = useCallback((pos) => { progress.current = pos; }, []);
  const onActive = useCallback((i) => {
    setCurrent((c) => (c[shown] === i ? c : { ...c, [shown]: i }));
    if (shown !== "proyectos") progress.current = i; // el carrete avisa por su cuenta, cuadro a cuadro
  }, [shown]);
  const openFromPanel = useCallback((hubId, i = null) => select(hubId, i, true, true), [select]);
  const lit = !hub ? null : LINKED.includes(hub) ? current[hub] ?? 0 : focus;

  // ---- Recorrido: anterior y siguiente por todo el perfil o por los resultados ----
  const all = useMemo(() => graph.nodes.filter((n) => n.kind === "leaf"), [graph]);
  const route = useMemo(() => (hits?.size ? all.filter((n) => hits.has(n.id)) : all), [all, hits]);
  const here = shown ? all.findIndex((n) => n.hub === shown && n.index === (lit ?? current[shown] ?? 0)) : -1;
  const near = (dir) => {
    if (here < 0) return null;
    const at = route.indexOf(all[here]);
    if (at >= 0) return route[(at + dir + route.length) % route.length];
    return dir > 0 ? route.find((n) => all.indexOf(n) > here) || route[0] : [...route].reverse().find((n) => all.indexOf(n) < here) || route[route.length - 1];
  };
  const prev = near(-1);
  const next = near(1);
  const step = (n) => { if (n && n !== all[here]) select(n.hub, n.index); };

  // ---- Teclado ----
  const keys = useRef(null);
  keys.current = (e) => {
    if (e.target.closest?.(".chat-widget")) return;
    const typing = e.target.closest?.("input, textarea");
    if (e.key === "Escape" && (hub || searching)) {
      e.preventDefault();
      if (hub) closePanel(); else closeSearch();
    } else if (typing || e.metaKey || e.ctrlKey || e.altKey) { /* escribiendo */ }
    else if (e.key === "/") { e.preventDefault(); openSearch(); }
    else if (hub && e.key === "ArrowRight") { e.preventDefault(); step(next); }
    else if (hub && e.key === "ArrowLeft") { e.preventDefault(); step(prev); }
  };
  useEffect(() => {
    if (!active) return undefined;
    // en captura: decide antes que el Escape que cierra la pantalla
    const onKey = (e) => keys.current(e);
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [active]);

  // Un clic fuera de la esfera quita la herramienta elegida
  useEffect(() => {
    if (!skill) return undefined;
    const onDown = (e) => { if (!e.target.closest?.("[data-skill-keep]")) setSkill(null); };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [skill]);

  // Peticiones desde la portada: un tema, o null para ver el grafo completo
  useEffect(() => {
    const onReq = (e) => { if (HUB_IDS.includes(e.detail)) select(e.detail, null, false); else setHub(null); };
    window.addEventListener("graph:select", onReq);
    return () => window.removeEventListener("graph:select", onReq);
  }, [select]);

  // Botón activo de la barra compacta: centrarlo en su fila
  const chipsRef = useRef(null);
  useEffect(() => {
    [".gx__chip--on", ".gx__leafchip--on"].forEach((selector) => {
      const el = chipsRef.current?.offsetParent && chipsRef.current.querySelector(selector);
      if (el) el.parentElement.scrollTo({ left: Math.max(0, el.offsetLeft - (el.parentElement.clientWidth - el.offsetWidth) / 2), behavior: "smooth" });
    });
  }, [hub, lit]);

  // Transición del contenido al cambiar de tema
  useEffect(() => {
    const el = panelRef.current?.querySelector(".gx__panel-body");
    if (!el || reduced()) return;
    gsap.fromTo(el, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.45, ease: "expo.out", clearProps: "transform" });
  }, [shown, lang]);

  const Panel = shown && PANELS[shown];
  const ui = t.graph;
  const count = hits && (hits.size === 0 ? ui.noResults : `${hits.size} ${hits.size === 1 ? ui.resultOne : ui.resultMany}`);

  return (
    <section
      id="explorar"
      ref={rootRef}
      className={`gx${hub ? " gx--open" : ""}${searching ? " gx--search" : ""}`}
      data-tint={tint && shown ? shown : undefined}
    >
      {/* Navegación compacta (una columna): temas y sus ramas como botones */}
      <nav className="gx__chips" ref={chipsRef} aria-label={ui.ariaLabel}>
        <div className="gx__chips-row">
          {onBack && (
            <button type="button" className="gx__chip gx__chip--back" onClick={onBack} aria-label={ui.backLabel}><Icon d={BACK} /></button>
          )}
          {HUB_IDS.map((id) => (
            <button key={id} type="button" className={`gx__chip${id === hub ? " gx__chip--on" : ""}`} aria-pressed={id === hub} onClick={() => select(id)}>
              {graph.titles[id]}
            </button>
          ))}
        </div>
        {hub && (
          <div className="gx__chips-row gx__chips-row--leaves" key={hub}>
            {graph.leaves[hub].map((label, i) => (
              <button key={label} type="button" className={`gx__leafchip${lit === i ? " gx__leafchip--on" : ""}`} onClick={() => select(hub, i)}>
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="gx__view">
        <GraphStage
          graph={drawn}
          hubIds={HUB_IDS}
          hub={hub}
          lit={lit}
          hits={hits}
          active={active}
          progress={progress}
          panelRef={panelRef}
          wheelRef={wheelRef}
          onPick={pick}
          nodeLabel={(n) => (n.kind === "root" ? (hub ? ui.allLabel : graph.titles["sobre-mi"]) : n.full || n.label)}
        />

        <div className="gx__top">
          {onBack && (
            <button type="button" className="gx__back" onClick={onBack}><Icon d={BACK} />{ui.backLabel}</button>
          )}
          <div className="gx__find" role="search">
            <div className="gx__find-box">
              <button type="button" className="gx__find-btn" onClick={() => (searching ? closeSearch() : openSearch())} aria-label={ui.searchLabel} aria-expanded={searching}>
                <Icon d="M20 20l-4.2-4.2M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
              </button>
              <input
                ref={inputRef}
                value={query}
                tabIndex={searching ? 0 : -1}
                aria-label={ui.searchLabel}
                placeholder={ui.searchPlaceholder}
                autoComplete="off"
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && ranked.length) { select(ranked[0].hub, ranked[0].index, true, true); if (oneColumn()) e.currentTarget.blur(); } }}
              />
              {query && (
                <button type="button" className="gx__find-btn" onClick={() => { setQuery(""); inputRef.current?.focus(); }} aria-label={ui.clearLabel}><Icon d={CLOSE} /></button>
              )}
            </div>
            <p className="gx__count" role="status">{count}</p>
          </div>
        </div>

        <div className="gx__foot">
          <h2 id="gx-title">{ui.title}</h2>
          <p>{ui.hint}</p>
          <ul className="gx__legend">
            <li className="gx__key gx__key--hub">{ui.levelTopic}</li>
            <li className="gx__key gx__key--leaf">{ui.levelDetail}</li>
            <li className="gx__key gx__key--link">{ui.levelLink}</li>
          </ul>
        </div>

        <button type="button" className="gx__tint" aria-pressed={tint} onClick={() => setTint((v) => !v)} aria-label={ui.tintLabel} title={ui.tintLabel}>
          <Icon d="M12 3a9 9 0 1 0 0 18c1.7 0 2-1 1.6-2.2-.5-1.6.5-2.8 2.1-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10zM7.5 11.5v.01M10 7.5v.01M15 7.5v.01" />
        </button>
      </div>

      <aside className="gx__panel" ref={panelRef} aria-label={shown ? graph.titles[shown] : undefined} inert={hub ? undefined : ""}>
        {Panel && (
          <>
            <div className="gx__panel-head">
              <h3>{graph.titles[shown]}</h3>
              <span className="gx__num"><b>{String(here + 1).padStart(2, "0")}</b> / {all.length}</span>
              <button type="button" className="gx__close" onClick={closePanel} aria-label={ui.closeLabel}><Icon d={CLOSE} /></button>
            </div>
            <div className="gx__panel-body" key={shown}>
              <Panel
                embedded
                focus={focus}
                onOpen={openFromPanel}
                request={request}
                onProgress={onProgress}
                onActive={onActive}
                wheelRef={wheelRef}
                skill={skill?.label || null}
                onPickSkill={(label, gi) => setSkill({ label, gi })}
              />
            </div>
            <div className="gx__steps">
              <button type="button" onClick={() => step(prev)}>
                <Icon d="M15 6l-6 6 6 6" /><span><small>{ui.prevLabel}</small>{prev?.full}</span>
              </button>
              <button type="button" onClick={() => step(next)}>
                <span><small>{ui.nextLabel}</small>{next?.full}</span><Icon d="M9 6l6 6-6 6" />
              </button>
            </div>
          </>
        )}
      </aside>
    </section>
  );
}
