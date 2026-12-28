import { useRef } from "react";
import { useI18n } from "../../i18n";
import { useGraphSpy } from "../../hooks/useGraphSpy";
import "./Volunteering.css";

// Voluntariado (desde LinkedIn): tarjetas en línea de tiempo.
// La que se lee enciende su nodo en el grafo, y elegir un nodo la trae a la vista.
export default function Volunteering({ request = null, onActive, wheelRef }) {
  const { t } = useI18n();
  const listRef = useRef(null);

  const active = useGraphSpy(listRef, { request, onActive, wheelRef });

  return (
    <section className="section vol">
      <ol className="vol__list" ref={listRef}>
        {t.volunteering.map((v, i) => (
          <li key={v.org} data-index={i} className={`vol__item${active === i ? " vol__item--focus" : ""}`}>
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
