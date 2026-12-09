import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import "./Research.css";

// Investigación como tarjetas que giran en 3D: al frente el logro, al reverso
// dónde y cuándo. Se giran con clic, Enter o Espacio.
export default function Research({ embedded = false, focus = null }) {
  const { t } = useI18n();
  const [flipped, setFlipped] = useState(() => new Set());
  const listRef = useRef(null);
  // desde el grafo: girar y mostrar la tarjeta pedida
  useEffect(() => {
    if (focus == null) return;
    setFlipped(new Set([focus]));
    listRef.current?.children[focus]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focus]);
  const toggle = (i) =>
    setFlipped((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section id={embedded ? undefined : "investigacion"} className="section research">
      {!embedded && <SectionHeading index="04" title={t.sectionTitles.research} />}
      <p className="research__hint">{t.researchUi.flipHint}</p>

      <ul className="flip-grid" ref={listRef}>
        {t.research.map((item, i) => {
          const isOn = flipped.has(i);
          return (
            <li key={item.title} className="flip">
              <button
                type="button"
                className={`flip__inner${isOn ? " flip__inner--on" : ""}`}
                aria-pressed={isOn}
                onClick={() => toggle(i)}
              >
                <span className="flip__face flip__front">
                  <span className="flip__type">{item.type}</span>
                  <span className="flip__title">{item.title}</span>
                  <span className="flip__turn" aria-hidden="true">↻</span>
                </span>
                <span className="flip__face flip__back" aria-hidden={!isOn}>
                  <span className="flip__venue">{item.venue}</span>
                  {item.place && <span className="flip__meta">{item.place}</span>}
                  <span className="flip__date">{item.date}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
