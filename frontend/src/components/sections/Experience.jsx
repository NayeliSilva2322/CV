import { useState } from "react";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import "./Experience.css";

// Cuántos logros se muestran antes de "Ver más" (el rol actual se muestra completo).
const VISIBLE_BULLETS = 2;

// Resalta cifras (98%, 15 TB, +120, ~2 horas…) para que se lean de un vistazo.
const METRIC = /((?:[~≈+−-]\s?)?\d+(?:[.,]\d+)?\s?(?:%|TB|h\/semana|h\/week|horas|hours|minutos|minutes|estudiantes|students|proyectos|projects)?)/g;

function withMetrics(text) {
  return text.split(METRIC).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

function Job({ job, index, labels }) {
  const [expanded, setExpanded] = useState(false);
  const collapsible = index > 0 && job.bullets.length > VISIBLE_BULLETS;
  const bullets = collapsible && !expanded ? job.bullets.slice(0, VISIBLE_BULLETS) : job.bullets;
  const listId = `job-${index}-bullets`;

  return (
    <Reveal as="li" className={`timeline__item${index === 0 ? " timeline__item--current" : ""}`} delay={index * 80}>
      <div className="timeline__marker" aria-hidden="true" />
      <div className="timeline__content">
        <div className="timeline__head">
          <h3>{job.role}</h3>
          <span className="timeline__period">{job.period}</span>
        </div>
        <p className="timeline__company">
          {job.company}
          {job.place ? ` — ${job.place}` : ""}
        </p>
        <ul className="timeline__bullets" id={listId}>
          {bullets.map((bullet) => (
            <li key={bullet.slice(0, 30)}>{withMetrics(bullet)}</li>
          ))}
        </ul>
        {collapsible && (
          <button
            type="button"
            className="timeline__toggle"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded
              ? labels.showLess
              : `${labels.showMore} (${job.bullets.length - VISIBLE_BULLETS})`}
          </button>
        )}
      </div>
    </Reveal>
  );
}

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experiencia" className="section experience">
      <SectionHeading index="02" title={t.sectionTitles.experience} />

      <ol className="timeline">
        {t.experience.map((job, i) => (
          <Job job={job} index={i} labels={t.experienceUi} key={`${job.company}-${job.role}`} />
        ))}
      </ol>
    </section>
  );
}
