import { useEffect, useRef } from "react";
import { useI18n } from "../../i18n";
import "./Volunteering.css";

// Voluntariado (desde LinkedIn): tarjetas en línea de tiempo.
// Desde el grafo, la rama elegida se resalta y se trae a la vista.
export default function Volunteering({ focus = null }) {
  const { t } = useI18n();
  const listRef = useRef(null);

  useEffect(() => {
    if (focus == null) return;
    listRef.current?.children[focus]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focus]);

  return (
    <section className="section vol">
      <ol className="vol__list" ref={listRef}>
        {t.volunteering.map((v, i) => (
          <li key={v.org} className={`vol__item${focus === i ? " vol__item--focus" : ""}`}>
            <span className="vol__dot" aria-hidden="true" />
            <div className="vol__card">
              <div className="vol__head">
                <span className="vol__area">{v.area}</span>
                <span className="vol__period">{v.period}</span>
              </div>
              <h4>{v.role}</h4>
              <p className="vol__org">{v.org}</p>
              <p className="vol__text">{v.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
