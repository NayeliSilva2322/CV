import { useRef } from "react";
import { useI18n } from "../../i18n";
import { useGraphSpy } from "../../hooks/useGraphSpy";
import "./About.css";

// "Título — Emisor" -> [título, emisor]
const splitName = (name) => {
  const at = name.lastIndexOf(" — ");
  return at < 0 ? [name, ""] : [name.slice(0, at), name.slice(at + 3)];
};

// Sobre mí en tres bloques: perfil, formación y certificaciones.
// El que se lee enciende su nodo en el grafo (mismo orden que about.nodes).
export default function About({ request = null, onActive, wheelRef }) {
  const { profile, about } = useI18n().t;
  const rootRef = useRef(null);
  const active = useGraphSpy(rootRef, { request, onActive, wheelRef });
  const block = (i) => ({ "data-index": i, className: `about__block${active === i ? " about__block--focus" : ""}` });

  return (
    <section className="section about" ref={rootRef}>
      <div {...block(0)}>
        <p className="about__intro">{about.intro}</p>
        <dl className="about__facts">
          {about.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="about__traits">
          {profile.traits.map((trait) => <li key={trait}>{trait}</li>)}
        </ul>
      </div>

      <div {...block(1)}>
        <h4>{about.educationLabel}</h4>
        <ol className="about__edu">
          {profile.education.map((edu) => (
            <li key={edu.title}>
              <span className="about__period">{edu.period}</span>
              <span className="about__name">{edu.title}</span>
              <span className="about__sub">{edu.school}{edu.place ? ` · ${edu.place}` : ""}</span>
            </li>
          ))}
        </ol>
      </div>

      <div {...block(2)}>
        <h4>{about.certificationsLabel} <span className="about__total">{profile.certifications.length}</span></h4>
        <ul className="about__certs">
          {profile.certifications.map((cert) => {
            const [title, issuer] = splitName(cert.name);
            const body = (
              <>
                <span className="about__period">{cert.date}</span>
                <span className="about__cert">
                  <span className="about__name">{title}</span>
                  {issuer && <span className="about__sub">{issuer}</span>}
                </span>
                {cert.url && <span className="about__go" aria-hidden="true">↗</span>}
              </>
            );
            return (
              <li key={cert.name}>
                {cert.url
                  ? <a className="about__row" href={cert.url} target="_blank" rel="noreferrer" title={about.credentialLabel}>{body}</a>
                  : <div className="about__row">{body}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
