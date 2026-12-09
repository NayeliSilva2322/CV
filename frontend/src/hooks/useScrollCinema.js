import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Movimiento cinematográfico ligado al scroll (GSAP + ScrollTrigger).
// Propósito: explicación y continuidad espacial en un portfolio (página que se
// visita pocas veces), así que el presupuesto de "delight" aplica aquí.
// Solo usa transform, opacity y clip-path. Con "reducir movimiento" no se
// registra nada y el contenido queda estático y visible.
//
// Marcas en el DOM:
//   [data-cinema="expand"]   imagen/visual que se expande de un marco recortado a lleno
//   [data-cinema="parallax"] capa que se desplaza más lento que el scroll
//   [data-cinema="title"]    título de sección que entra desde abajo
//   [data-cinema="rule"]     línea decorativa del título que se dibuja
export function useScrollCinema(rootRef, deps = []) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1) Imágenes que se expanden suavemente al entrar en pantalla
      gsap.utils.toArray(root.querySelectorAll('[data-cinema="expand"]')).forEach((el) => {
        const inner = el.querySelector("img, video, svg");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 45%",
            scrub: 0.8,
          },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(14% 16% 14% 16% round 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "none" }
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.18 }, { scale: 1, ease: "none" }, 0);
        }
      });

      // 2) Parallax suave (el retrato y el radar 3D se quedan atrás al bajar)
      gsap.utils.toArray(root.querySelectorAll('[data-cinema="parallax"]')).forEach((el) => {
        gsap.to(el, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });

      // 3) Títulos de sección: entrada única con curva ease-out fuerte
      gsap.utils.toArray(root.querySelectorAll('[data-cinema="title"]')).forEach((el) => {
        gsap.from(el, {
          yPercent: 40,
          opacity: 0,
          duration: 0.7,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // 4) La línea del título se dibuja de izquierda a derecha
      gsap.utils.toArray(root.querySelectorAll('[data-cinema="rule"]')).forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    });

    // Otras secciones (p. ej. Experiencia) crean pins propios: ordenar y recalcular
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // Los cambios de idioma o de layout mueven las posiciones de los triggers
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
