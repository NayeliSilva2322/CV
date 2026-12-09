import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger);

// Resalta cifras (98%, 15 TB, +120, ~2 horas…) para que se lean de un vistazo.
const METRIC = /((?:[~≈+−-]\s?)?\d+(?:[.,]\d+)?\s?(?:%|TB|h\/semana|h\/week|horas|hours|minutos|minutes|estudiantes|students|proyectos|projects)?)/g;

function withMetrics(text) {
  return text.split(METRIC).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

// Experiencia como recorrido horizontal: la sección se fija en pantalla y el
// scroll vertical mueve las tarjetas de lado. En móvil o con "reducir
// movimiento" las tarjetas se apilan en vertical, sin fijar nada.
export default function Experience({ embedded = false, focus = null }) {
  const { t, lang } = useI18n();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || embedded) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => track.scrollWidth - track.parentElement.clientWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 8%",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(barRef.current, { scaleX: self.progress }),
        },
      });
      // Cada tarjeta se ilumina al pasar por el centro
      gsap.utils.toArray(track.children).forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.45, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 85%",
              end: "left 45%",
              scrub: true,
            },
          }
        );
      });
    });
    return () => mm.revert();
  }, [lang, embedded]);

  // desde el grafo: llevar a la tarjeta del puesto elegido
  useEffect(() => {
    if (!embedded || focus == null) return;
    trackRef.current?.children[focus]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [embedded, focus]);

  return (
    <section id={embedded ? undefined : "experiencia"} className={`section experience${embedded ? " experience--embedded" : ""}`} ref={sectionRef}>
      {!embedded && <SectionHeading index="02" title={t.sectionTitles.experience} />}
      <div className="xp__viewport">
        <ol className="xp__track" ref={trackRef}>
          {t.experience.map((job, i) => (
            <li className={`xp__card${i === 0 ? " xp__card--current" : ""}${embedded && focus === i ? " xp__card--focus" : ""}`} key={`${job.company}-${job.role}`}>
              <div className="xp__head">
                <span className="xp__step">{String(t.experience.length - i).padStart(2, "0")}</span>
                <span className="xp__period">{job.period}</span>
              </div>
              <h3>{job.role}</h3>
              <p className="xp__company">
                {job.company}
                {job.place ? ` — ${job.place}` : ""}
              </p>
              <ul className="xp__bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 30)}>{withMetrics(bullet)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <div className="xp__progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </section>
  );
}
