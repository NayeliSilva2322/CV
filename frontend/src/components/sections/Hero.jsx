import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useI18n } from "../../i18n";
import "./Hero.css";

// three.js va en un chunk aparte para no frenar la primera carga.
const RadarField3D = lazy(() => import("../three/RadarField3D"));

// Pantalla 1 (overview): una sola vista, sin scroll, con entrada cinematográfica.
// - Secuencia de apertura con GSAP: el nombre sube desde una máscara, luego el
//   texto, los botones, los logros y el retrato sobre el radar 3D.
// - Profundidad: con el mouse, el retrato, el radar y las etiquetas se mueven a
//   distinta velocidad (parallax) y una luz suave sigue al cursor.
// - "Más información" abre la pantalla del grafo.
export default function Hero({ onOpen, hidden = false }) {
  const { t, lang } = useI18n();
  const { profile, hero } = t;
  const [photoOk, setPhotoOk] = useState(true);
  const rootRef = useRef(null);

  // Secuencia de entrada
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".ov__bar > *", { opacity: 0, y: -12, duration: 0.6, stagger: 0.08 })
          .from(".ov__name-line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.1)
          .from(".ov__eyebrow", { opacity: 0, x: -16, duration: 0.8 }, 0.35)
          .from(".ov__lead", { opacity: 0, y: 18, duration: 0.9 }, 0.5)
          .from(".ov__actions > *", { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, 0.65)
          .from(".ov__stat", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 }, 0.8)
          .from(".ov__portrait", { opacity: 0, scale: 0.94, duration: 1.3 }, 0.3)
          .from(".ov__radar", { opacity: 0, duration: 1.6, ease: "power2.out" }, 0.5)
          .from(".ov__tag", { opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, 1)
          .from(".ov__ticker", { opacity: 0, duration: 1 }, 1.1);
      });
    }, root);
    return () => ctx.revert();
  }, [lang]);

  // Parallax por capas + luz que sigue al cursor (solo con mouse)
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return undefined;
    const layers = gsap.utils.toArray(root.querySelectorAll("[data-depth]")).map((el) => ({
      depth: parseFloat(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
    }));
    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => { l.x(px * l.depth); l.y(py * l.depth); });
      root.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
      root.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  const [first, ...rest] = profile.name.split(" ");
  const nameLines = [first + " " + (rest[0] || ""), rest.slice(1).join(" ")].filter(Boolean);

  return (
    <section id="inicio" className="ov" ref={rootRef} aria-hidden={hidden} inert={hidden ? "" : undefined}>
      <div className="ov__bg" aria-hidden="true">
        <div className="ov__grid" />
        <div className="ov__spot" />
        <div className="ov__grain" />
      </div>

      <header className="ov__bar">
        <span className="ov__logo"><span className="ov__logo-dot" />CSA</span>
        <span className="ov__status"><span className="ov__status-dot" />{hero.status}</span>
      </header>

      <div className="ov__stage">
        <div className="ov__copy">
          <p className="ov__eyebrow">{profile.role}</p>
          <h1 className="ov__name">
            {nameLines.map((line) => (
              <span className="ov__name-line" key={line}><span>{line}</span></span>
            ))}
          </h1>
          <p className="ov__lead">{hero.lead}</p>
          <div className="ov__actions">
            <button type="button" className="ov__cta" onClick={(e) => onOpen("proyectos", e.currentTarget)}>
              <span>{hero.ctaMore}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <a className="ov__ghost" href={t.contactCv.cvPath} download>{hero.ctaCv}</a>
            <button type="button" className="ov__link" onClick={(e) => onOpen("contacto", e.currentTarget)}>{hero.ctaContact}</button>
          </div>
        </div>

        <div className="ov__visual">
          <div className="ov__radar" data-depth="14">
            <Suspense fallback={null}>
              <RadarField3D className="ov__radar3d" />
            </Suspense>
          </div>
          <div className="ov__rings" data-depth="22" aria-hidden="true"><span /><span /></div>
          <div className="ov__portrait" data-depth="34">
            {photoOk && <img src="/profile/photo.png" alt={profile.name} onError={() => setPhotoOk(false)} />}
          </div>
          {hero.tags.map((tag, i) => (
            <span key={tag} className={`ov__tag ov__tag--${i}`} data-depth={String(48 + i * 10)} aria-hidden="true">{tag}</span>
          ))}
        </div>
      </div>

      <ul className="ov__stats">
        {hero.highlights.map((item) => (
          <li className="ov__stat" key={item.value}>
            <span className="ov__stat-value">{item.value}</span>
            <span className="ov__stat-label">{item.label}</span>
          </li>
        ))}
      </ul>

      <div className="ov__ticker" aria-hidden="true">
        <div className="ov__ticker-track">
          {[0, 1].map((k) => (
            <span key={k}>{hero.ticker.map((w) => <span key={w + k}>{w}<i>✦</i></span>)}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
