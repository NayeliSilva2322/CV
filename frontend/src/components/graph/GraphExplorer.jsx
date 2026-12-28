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
import { HUB_IDS, announceHub } from "./graphNav";
import "./GraphExplorer.css";

// Pantalla 2: un grafo de todo el perfil y un panel al costado.
// - Nodo central: Cyndi. Alrededor, 6 temas (hubs); cada tema tiene sus hojas
//   (cada proyecto, cada puesto, cada categoría de skills…).
// - Al elegir un tema, el grafo gira para acercarlo al panel y el panel muestra
//   su contenido interactivo. Elegir una hoja abre su tema y la enfoca.
// - Los nodos flotan suavemente y se pueden arrastrar (vuelven con un resorte).
// - Con "reducir movimiento": sin flotación ni giro animado.

const VB_W = 740;
const VB_H = 600;
const CX = 230;
const CY = 300;
const R_HUB = 150;
const R_BRANCH = 195; // las ramas salen en abanico desde su tema

const LEAN = 0.18; // cuánto gira el grafo para acercar la rama activa

const LINKED = ["proyectos", "experiencia", "skills", "investigacion", "voluntariado"];

const PANELS = {
  proyectos: ProjectGallery,
  experiencia: Experience,
  skills: SkillSphere,
  investigacion: Research,
  voluntariado: Volunteering,
  "sobre-mi": About,
  contacto: ContactCV,
};

export default function GraphExplorer({ active = true, onBack }) {
  const { t, lang } = useI18n();
  const [hub, setHub] = useState("proyectos");
  const [focus, setFocus] = useState(null);
  const [hover, setHover] = useState(null);
  // Temas que se mueven con el grafo (LINKED): qué rama pide el grafo y cuál va al frente
  const [request, setRequest] = useState(null);
  const [current, setCurrent] = useState({});
  const lean = useRef({ value: 0 }); // giro extra del grafo que sigue al panel
  const graphRef = useRef(null);
  const wheelRef = useRef(null);
  // Herramienta elegida en la esfera de Skills: { label, gi } (3.er nivel del grafo)
  const [skill, setSkill] = useState(null);
  const svgRef = useRef(null);
  const nodeEls = useRef({});
  const edgeEls = useRef({});
  const angle = useRef({ value: 0 });
  const offsets = useRef({});
  const panelRef = useRef(null);

  // ---- Datos del grafo a partir del contenido del sitio ----
  const graph = useMemo(() => {
    const titles = {
      proyectos: t.sectionTitles.projects,
      experiencia: t.sectionTitles.experience,
      skills: "Skills",
      investigacion: t.nav.find((n) => n.id === "investigacion")?.label,
      voluntariado: t.nav.find((n) => n.id === "voluntariado")?.label,
      "sobre-mi": t.nav.find((n) => n.id === "sobre-mi")?.label,
      contacto: t.nav.find((n) => n.id === "contacto")?.label,
    };
    const leaves = {
      proyectos: t.projects.map((p) => p.title.split(" — ")[0].split(" con ")[0]),
      experiencia: t.experience.map((j) => j.role.split(" — ")[0]),
      skills: t.skillGroups.map((g) => g.category),
      investigacion: t.research.map((r) => r.venue.split(" — ")[0]),
      voluntariado: t.volunteering.map((v) => v.org),
      "sobre-mi": t.profile.education.map((e) => e.school.split(" (")[0]),
      contacto: ["Email", "LinkedIn", "GitHub"],
    };
    const nodes = [{ id: "root", kind: "root", label: t.profile.name, base: 0, r: 0 }];
    const edges = [];
    HUB_IDS.forEach((hid, h) => {
      const base = (h / HUB_IDS.length) * Math.PI * 2;
      nodes.push({ id: hid, kind: "hub", hub: hid, label: titles[hid], base, r: R_HUB });
      edges.push({ id: `root-${hid}`, a: "root", b: hid, hub: hid });
      const list = leaves[hid];
      const spread = Math.min(2.1, 0.36 * list.length);
      list.forEach((label, i) => {
        const off = list.length === 1 ? 0 : -spread / 2 + (spread * i) / (list.length - 1);
        const id = `${hid}:${i}`;
        nodes.push({ id, kind: "leaf", hub: hid, index: i, label, base, off, r: R_BRANCH });
        edges.push({ id: `${hid}-${id}`, a: hid, b: id, hub: hid });
      });
    });
    if (skill && hub === "skills") {
      const parent = nodes.find((n) => n.id === `skills:${skill.gi}`);
      if (parent) {
        nodes.push({ id: "tool", kind: "tool", hub: "skills", label: skill.label, base: parent.base, off: parent.off, r: parent.r, parent: parent.id });
        edges.push({ id: "tool-edge", a: parent.id, b: "tool", hub: "skills" });
      }
    }
    return { nodes, edges, titles, leaves };
  }, [t, skill, hub]);

  // Escala de lectura: cuando el grafo se dibuja pequeño (tablet), las etiquetas
  // crecen en unidades del SVG para no bajar de ~12px en pantalla.
  const [lk, setLk] = useState(1);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const ro = new ResizeObserver(([en]) => {
      const w = en.contentRect.width;
      if (!w) return;
      const k = Math.min(1.5, Math.max(1, 520 / w));
      setLk(Math.round(k * 20) / 20);
    });
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  const posOf = useCallback((node, time) => {
    const a = node.base - angle.current.value - lean.current.value;
    let x;
    let y;
    if (node.kind === "tool") {
      // 3.er nivel: sigue la dirección de su rama, un poco más afuera
      const hx = CX + Math.cos(a) * R_HUB;
      const hy = CY + Math.sin(a) * R_HUB;
      const la = a + node.off;
      x = hx + Math.cos(la) * (node.r + 105);
      y = hy + Math.sin(la) * (node.r + 105);
    } else if (node.kind === "leaf") {
      // posición del tema y, desde ahí, la rama en abanico
      const hx = CX + Math.cos(a) * R_HUB;
      const hy = CY + Math.sin(a) * R_HUB;
      x = hx + Math.cos(a + node.off) * node.r;
      y = hy + Math.sin(a + node.off) * node.r;
    } else {
      x = CX + Math.cos(a) * node.r;
      y = CY + Math.sin(a) * node.r;
    }
    const o = offsets.current[node.id];
    if (o) { x += o.x; y += o.y; }
    if (time != null && node.kind !== "root") {
      const ph = node.base * 7.3;
      x += Math.sin(time * 0.7 + ph) * (node.kind === "leaf" ? 6 : 3);
      y += Math.cos(time * 0.6 + ph) * (node.kind === "leaf" ? 6 : 3);
    }
    return { x, y };
  }, []);

  // ---- Bucle de render: mueve nodos y aristas sin re-render de React ----
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const byId = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const draw = () => {
      const time = reduce ? null : (performance.now() - start) / 1000;
      const pos = {};
      graph.nodes.forEach((n) => {
        pos[n.id] = posOf(n, time);
        const el = nodeEls.current[n.id];
        if (el) el.setAttribute("transform", `translate(${pos[n.id].x.toFixed(1)} ${pos[n.id].y.toFixed(1)})`);
      });
      graph.edges.forEach((e) => {
        const el = edgeEls.current[e.id];
        if (!el || !byId[e.a]) return;
        const a = pos[e.a];
        const b = pos[e.b];
        el.setAttribute("x1", a.x.toFixed(1)); el.setAttribute("y1", a.y.toFixed(1));
        el.setAttribute("x2", b.x.toFixed(1)); el.setAttribute("y2", b.y.toFixed(1));
      });
    };
    const loop = () => { draw(); raf = visible ? requestAnimationFrame(loop) : 0; };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    if (svgRef.current) io.observe(svgRef.current);
    draw();
    if (active) raf = requestAnimationFrame(loop);
    else visible = false;
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [graph, posOf, active]);

  // ---- Selección: girar el grafo para acercar el tema elegido al panel ----
  const select = useCallback((hubId, leafIndex = null, fromUser = true, open = false) => {
    if (hubId !== "skills") setSkill(null);
    if (LINKED.includes(hubId)) {
      setRequest((r) => ({ index: leafIndex, open, id: (r?.id || 0) + 1 }));
      // rama de un tema ya abierto: el panel lleva el movimiento
      if (hub === hubId && leafIndex != null) {
        if (hubId === "skills" && window.matchMedia("(max-width: 900px)").matches) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    } else {
      gsap.to(lean.current, { value: 0, duration: 1.1, ease: "expo.inOut", overwrite: true });
    }
    setHub(hubId);
    setFocus(leafIndex);
    announceHub(hubId);
    const node = graph.nodes.find((n) => n.id === hubId);
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // ángulo más corto que deja el tema a la derecha (ángulo 0)
    const cur = angle.current.value;
    let target = node.base;
    while (target - cur > Math.PI) target -= Math.PI * 2;
    while (target - cur < -Math.PI) target += Math.PI * 2;
    if (reduce) angle.current.value = target;
    else gsap.to(angle.current, { value: target, duration: 1.1, ease: "expo.inOut" });
    // En pantallas de una columna el panel queda debajo del grafo: bajar hasta él
    // para que se vea el cambio (las hojas luego se centran en su elemento).
    if (fromUser && window.matchMedia("(max-width: 900px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, [graph, hub]);

  // El panel mueve el grafo: la rama activa se acerca
  const onProgress = useCallback((pos, smooth = false) => {
    const list = graph.nodes.filter((n) => n.kind === "leaf" && n.hub === hub);
    if (!list.length) return;
    const i = Math.min(Math.floor(pos), list.length - 1);
    const a = list[i].off;
    const b = (list[i + 1] || list[i]).off;
    const value = (a + (b - a) * (pos - i)) * LEAN;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (smooth && !reduce) gsap.to(lean.current, { value, duration: 0.6, ease: "power3.out", overwrite: true });
    else { gsap.killTweensOf(lean.current); lean.current.value = value; }
  }, [graph, hub]);

  const onActive = useCallback((i) => {
    setCurrent((c) => (c[hub] === i ? c : { ...c, [hub]: i }));
    if (hub !== "proyectos") onProgress(i, true); // el carrete avisa por su cuenta, cuadro a cuadro
  }, [hub, onProgress]);

  // Con el cursor sobre el grafo, la rueda del mouse mueve el panel
  useEffect(() => {
    const el = graphRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (!wheelRef.current || e.ctrlKey) return;
      e.preventDefault();
      wheelRef.current(e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const openFromPanel = useCallback((hubId, i = null) => select(hubId, i, true, true), [select]);
  const lit = LINKED.includes(hub) ? current[hub] ?? null : focus; // rama encendida

  // Un clic fuera de la esfera / del filtro quita la herramienta elegida
  useEffect(() => {
    if (!skill) return undefined;
    const onDown = (e) => {
      if (e.target.closest?.("[data-skill-keep]")) return;
      setSkill(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [skill]);

  // Ángulo inicial y peticiones desde el menú lateral
  // (solo al montar y al cambiar de idioma: el giro animado lo hace select)
  useEffect(() => {
    const node = graph.nodes.find((n) => n.id === hub);
    if (node) angle.current.value = node.base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  useEffect(() => {
    const onReq = (e) => { if (HUB_IDS.includes(e.detail)) select(e.detail, null, false); };
    window.addEventListener("graph:select", onReq);
    return () => window.removeEventListener("graph:select", onReq);
  }, [select]);

  // Botón activo de la barra compacta: centrarlo en su fila (solo desplazamiento horizontal)
  const chipsRef = useRef(null);
  const centerChip = (selector) => {
    const el = chipsRef.current?.offsetParent && chipsRef.current.querySelector(selector);
    if (!el) return;
    const row = el.parentElement;
    row.scrollTo({ left: Math.max(0, el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2), behavior: "smooth" });
  };
  useEffect(() => { centerChip(".gx__chip--on"); }, [hub]);
  useEffect(() => { centerChip(".gx__leafchip--on"); }, [hub, lit]);

  // Transición del panel al cambiar de tema
  useEffect(() => {
    const el = panelRef.current?.querySelector(".gx__panel-body");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.45, ease: "expo.out" });
  }, [hub, lang]);

  // ---- Arrastre de nodos con regreso elástico ----
  const drag = useRef(null);
  const toSvg = (e) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  const onNodeDown = (e, node) => {
    if (node.kind === "root" || node.kind === "tool") return;
    const p = toSvg(e);
    const o = offsets.current[node.id] || (offsets.current[node.id] = { x: 0, y: 0 });
    gsap.killTweensOf(o);
    drag.current = { node, start: p, o0: { ...o }, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onNodeMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const p = toSvg(e);
    const dx = p.x - d.start.x;
    const dy = p.y - d.start.y;
    if (Math.hypot(dx, dy) > 4) d.moved = true;
    const o = offsets.current[d.node.id];
    o.x = d.o0.x + dx; o.y = d.o0.y + dy;
  };
  const onNodeUp = (node) => {
    const d = drag.current;
    drag.current = null;
    const o = offsets.current[node.id];
    if (o) gsap.to(o, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
    if (!d || !d.moved) activate(node);
  };
  const activate = (node) => {
    if (node.kind === "tool") return;
    if (node.kind === "root") { onBack?.(); return; }
    if (node.kind === "hub") select(node.hub);
    else if (node.kind === "leaf") select(node.hub, node.index);
  };

  const Panel = PANELS[hub];
  const isLit = (n) => n.kind === "root" || n.hub === hub || n.id === hover;
  const toolParent = skill && hub === "skills" ? `skills:${skill.gi}` : null;

  return (
    <section id="explorar" className="gx">
      <header className="gx__intro">
        {onBack && (
          <button type="button" className="gx__back" onClick={onBack}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {t.graph.backLabel}
          </button>
        )}
        <h2 id="gx-title">{t.graph.title}</h2>
        <p>{t.graph.lead}</p>
      </header>

      {/* Navegación compacta (una columna): temas y sus ramas como botones */}
      <nav className="gx__chips" ref={chipsRef} aria-label={t.graph.ariaLabel}>
        <div className="gx__chips-row">
          {onBack && (
            <button type="button" className="gx__chip gx__chip--back" onClick={onBack} aria-label={t.graph.backLabel}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          )}
          {HUB_IDS.map((id) => (
            <button key={id} type="button" className={`gx__chip${id === hub ? " gx__chip--on" : ""}`} aria-pressed={id === hub} onClick={() => select(id)}>
              {graph.titles[id]}
            </button>
          ))}
        </div>
        <div className="gx__chips-row gx__chips-row--leaves" key={hub}>
          {graph.leaves[hub].map((label, i) => (
            <button key={label} type="button" className={`gx__leafchip${lit === i ? " gx__leafchip--on" : ""}`} onClick={() => select(hub, i)}>
              {label}
            </button>
          ))}
        </div>
      </nav>

      <div className="gx__layout">
        <div className="gx__graph" ref={graphRef}>
          <svg ref={svgRef} viewBox={`0 0 ${VB_W} ${VB_H}`} className="gx__svg" role="group" aria-label={t.graph.ariaLabel} style={{ "--lk": lk }}>
            <defs>
              <radialGradient id="gx-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff4f93" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ff4f93" stopOpacity="0" />
              </radialGradient>
              <clipPath id="gx-avatar"><circle r="46" /></clipPath>
            </defs>
            <circle cx={CX} cy={CY} r={R_HUB + 120} fill="url(#gx-glow)" pointerEvents="none" />
            <circle cx={CX} cy={CY} r={R_HUB} className="gx__orbit" />
            

            {graph.edges.filter((e) => !(e.b.includes(":") || e.b === "tool") || e.hub === hub).map((e) => (
              <line
                key={e.id}
                ref={(el) => { edgeEls.current[e.id] = el; }}
                className={`gx__edge${e.hub === hub ? " gx__edge--on" : ""}${e.b.includes(":") ? " gx__edge--leaf" : ""}${e.b === "tool" ? " gx__edge--tool" : ""}`}
              />
            ))}

            {graph.nodes.filter((n) => (n.kind !== "leaf" && n.kind !== "tool") || n.hub === hub).map((n) => {
              const selectedLeaf = n.kind === "leaf" && n.hub === hub && n.index === lit;
              const cls = [
                "gx__node",
                `gx__node--${n.kind}`,
                isLit(n) ? "gx__node--lit" : "",
                n.id === hub ? "gx__node--active" : "",
                selectedLeaf || n.id === toolParent ? "gx__node--focus" : "",
              ].join(" ");
              const showLabel = true;
              return (
                <g
                  key={n.id}
                  ref={(el) => { nodeEls.current[n.id] = el; }}
                  className={cls}
                  role={n.kind === "tool" ? undefined : "button"}
                  tabIndex={n.kind === "tool" ? undefined : 0}
                  data-skill-keep={n.kind === "tool" ? "" : undefined}
                  aria-label={n.kind === "root" ? t.graph.backLabel : n.label}
                  aria-pressed={n.kind === "hub" ? n.id === hub : undefined}
                  onPointerDown={(e) => onNodeDown(e, n)}
                  onPointerMove={onNodeMove}
                  onPointerUp={() => onNodeUp(n)}
                  onPointerEnter={() => setHover(n.id)}
                  onPointerLeave={() => setHover((h) => (h === n.id ? null : h))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(n); }
                  }}
                >
                  <g className="gx__node-body" style={n.kind === "leaf" ? { animationDelay: `${n.index * 45}ms` } : undefined}>
                  <title>{n.kind === "root" ? t.graph.backLabel : n.label}</title>
                  {n.kind !== "root" && n.kind !== "tool" && <circle r={(n.kind === "hub" ? 44 : 24) * lk} className="gx__hit" />}
                  {n.kind === "root" ? (
                    <>
                      <circle r="52" className="gx__root-ring" />
                      <image href="/profile/photo.png" x="-46" y="-46" width="92" height="92" clipPath="url(#gx-avatar)" preserveAspectRatio="xMidYMin slice" />
                    </>
                  ) : (
                    <circle r={n.kind === "hub" ? 26 : n.kind === "tool" ? 11 : 8} className="gx__dot" />
                  )}
                  {n.kind === "hub" && <circle r="34" className="gx__halo" />}
                  {showLabel && (
                    <text
                      className="gx__label"
                      y={n.id === hub
                        ? -40 - (lk - 1) * 10 /* tema activo: etiqueta arriba, lejos del nombre central */
                        : (n.kind === "root" ? 80 : n.kind === "hub" ? 54 : n.kind === "tool" ? 34 : 30) + (lk - 1) * (n.kind === "root" ? 14 : 10)}
                      textAnchor="middle"
                    >
                      {(() => { const max = n.kind === "leaf" && lk > 1.1 ? 20 : 24; return n.label.length > max ? `${n.label.slice(0, max - 1)}…` : n.label; })()}
                    </text>
                  )}
                  </g>
                </g>
              );
            })}
          </svg>
          <p className="gx__hint">{t.graph.hint}</p>
        </div>

        <aside className="gx__panel" ref={panelRef} aria-live="polite">
          <div className="gx__panel-head">
            <span className="gx__crumb">{t.profile.name} / </span>
            <h3>{graph.titles[hub]}</h3>
          </div>
          <div className="gx__panel-body" key={hub}>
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
        </aside>
      </div>
    </section>
  );
}
