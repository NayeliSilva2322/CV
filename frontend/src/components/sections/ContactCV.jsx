import { useI18n } from "../../i18n";
import Button from "../ui/Button";
import "./ContactCV.css";

const ICONS = {
  email: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />,
  linkedin: <path d="M5 10v9M5 5.5v.01M10 19v-9M10 14c0-5 8-5 8 0v5" />,
  github: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
};
// Ramas del grafo: Email, LinkedIn y GitHub
const LEAVES = ["email", "linkedin", "github"];

const handle = (url) => url.replace(/\/+$/, "").split("/").pop();

// Contacto: invitación arriba, datos en cuadrícula y el CV en una franja a todo el ancho.
// Elegir una rama del grafo resalta su dato.
export default function ContactCV({ focus = null }) {
  const { profile, contactCv } = useI18n().t;

  const links = [
    { id: "email", value: profile.email, href: `mailto:${profile.email}` },
    { id: "phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },
    profile.linkedin && { id: "linkedin", value: handle(profile.linkedin), href: profile.linkedin },
    profile.github && { id: "github", value: handle(profile.github), href: profile.github },
  ].filter(Boolean);

  return (
    <section className="section contact">
      <p className="contact__lead">{contactCv.contactLead}</p>

      <ul className="contact__grid">
        {links.map(({ id, value, href }) => (
          <li key={id}>
            <a
              className={`contact__card${LEAVES[focus] === id ? " contact__card--on" : ""}`}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <span className="contact__icon">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[id]}</svg>
              </span>
              <span className="contact__text">
                <span className="contact__label">{contactCv.linkLabels[id]}</span>
                <span className="contact__value">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="contact__cv">
        <div>
          <h4>{contactCv.cvLabel}</h4>
          <p>{contactCv.cvLead}</p>
        </div>
        <div className="contact__actions">
          <Button as="a" href={contactCv.cvPath} variant="primary" download>
            {contactCv.downloadLabel}
          </Button>
          <Button as="a" href={contactCv.cvPath} variant="outline" target="_blank" rel="noreferrer">
            {contactCv.viewInBrowserLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
