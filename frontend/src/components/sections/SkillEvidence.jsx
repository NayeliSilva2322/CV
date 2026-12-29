import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import { evidenceOf, idOf } from "../graph/graphLinks";
import "./SkillEvidence.css";

// Skills con evidencia: una categoría a la vez y, para cada herramienta, dónde
// se usó. Elegir una la enciende en el grafo junto con esos nodos; cada
// evidencia abre su proyecto, puesto o certificación.
export default function SkillEvidence({ request = null, skill = null, onPickSkill, onActive, onOpen, wheelRef }) {
  const { t } = useI18n();
  const ui = t.skillsUi;
  const rootRef = useRef(null);
  const [active, setActive] = useState(request?.index ?? 0);
  const group = t.skillGroups[active];

  useEffect(() => { onActive?.(active); }, [active, onActive]);

  // Un nodo del grafo (o anterior / siguiente) cambia la categoría
  const last = useRef(request?.id);
  useEffect(() => {
    if (!request || request.id === last.current) return;
    last.current = request.id;
    setActive(request.index ?? 0);
    onPickSkill?.(null);
    rootRef.current?.closest(".gx__panel-body")?.scrollTo({ top: 0 });
  }, [request, onPickSkill]);

  // La rueda sobre el grafo desplaza el panel
  useEffect(() => {
    if (!wheelRef) return undefined;
    wheelRef.current = (delta) => { const box = rootRef.current?.closest(".gx__panel-body"); if (box) box.scrollTop += delta; };
    return () => { wheelRef.current = null; };
  }, [wheelRef]);

  const proof = useMemo(
    () => Object.fromEntries([...group.core, ...group.items].map((tool) => [tool, evidenceOf(t, tool)])),
    [group, t]
  );

  // Sin herramienta elegida: todo lo que respalda la categoría
  const shown = useMemo(() => {
    if (skill && proof[skill]) return proof[skill];
    const seen = new Map();
    Object.values(proof).flat().forEach((e) => { if (!seen.has(idOf(e))) seen.set(idOf(e), e); });
    return [...seen.values()];
  }, [skill, proof]);

  const tool = (name, core) => {
    const n = proof[name].length;
    const on = skill === name;
    return (
      <li key={name}>
        <button
          type="button"
          className={`sk__tool${core ? " sk__tool--core" : ""}${on ? " is-on" : ""}${n ? "" : " is-plain"}`}
          aria-pressed={on}
          disabled={!n}
          onClick={() => onPickSkill?.(on ? null : { label: name, gi: active, nodes: proof[name].map(idOf) })}
        >
          {name}
          {n > 0 && <span className="sk__n" aria-label={`${n} ${n === 1 ? ui.useOne : ui.useMany}`}>{n}</span>}
        </button>
      </li>
    );
  };

  const kinds = { proyectos: ui.project, experiencia: ui.job, voluntariado: ui.volunteer, "sobre-mi": ui.study };

  return (
    <section className="section sk" ref={rootRef}>
      <header key={active} className="sk__head">
        <h4>{group.category}</h4>
        <p>{group.note}</p>
        <ul className="sk__core">{group.core.map((s) => tool(s, true))}</ul>
        <ul className="sk__more">{group.items.map((s) => tool(s, false))}</ul>
      </header>

      <div className="sk__proof" aria-live="polite">
        <h5>{skill ? `${ui.whereTool} ${skill}` : ui.whereAll}</h5>
        <ol key={skill || active}>
          {shown.map((e) => (
            <li key={idOf(e)}>
              <button type="button" className="sk__item" onClick={() => onOpen?.(e.hub, e.index)}>
                <span className="sk__kind">{kinds[e.hub]}</span>
                <span className="sk__title">{e.title}</span>
                <span className="sk__meta">{e.meta}</span>
                {e.text && <span className="sk__text">{e.text}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
