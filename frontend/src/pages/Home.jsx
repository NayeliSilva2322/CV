import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Hero from "../components/sections/Hero";
import GraphExplorer from "../components/graph/GraphExplorer";
import { HUB_IDS, requestHub } from "../components/graph/graphNav";

// Dos pantallas sin scroll largo:
//   1. Overview (Hero)
//   2. El grafo al centro, que se abre como un círculo que se expande desde el botón
//      pulsado y se cierra igual con "Volver" o Escape.
export default function Home() {
  const [open, setOpen] = useState(false);
  const heroWrap = useRef(null);
  const graphWrap = useRef(null);
  const origin = useRef({ x: "50%", y: "50%" });
  const opener = useRef(null);
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const openGraph = useCallback((hub = null, el = null) => {
    opener.current = el;
    if (el) {
      const r = el.getBoundingClientRect();
      origin.current = { x: `${r.left + r.width / 2}px`, y: `${r.top + r.height / 2}px` };
    } else {
      origin.current = { x: "50%", y: "50%" };
    }
    setOpen(true);
    // el grafo ya está montado: pedirle un tema, o null para verlo completo
    requestAnimationFrame(() => requestHub(hub));
  }, []);

  const closeGraph = useCallback(() => setOpen(false), []);

  // Animación de apertura / cierre
  useEffect(() => {
    const g = graphWrap.current;
    const h = heroWrap.current;
    if (!g || !h) return;
    const { x, y } = origin.current;
    document.body.style.overflow = open ? "hidden" : "";

    if (reduce()) {
      gsap.set(g, { autoAlpha: open ? 1 : 0, clipPath: "none" });
      if (open) g.querySelector(".gx__back")?.focus();
      else opener.current?.focus();
      return;
    }

    if (open) {
      gsap.set(g, { autoAlpha: 1, clipPath: `circle(0px at ${x} ${y})` });
      g.scrollTop = 0;
      const tl = gsap.timeline();
      tl.to(h, { scale: 0.94, opacity: 0.35, filter: "blur(6px)", duration: 0.9, ease: "expo.inOut" }, 0)
        .to(g, { clipPath: `circle(150% at ${x} ${y})`, duration: 1, ease: "expo.inOut" }, 0)
        .from(g.querySelectorAll(".gx__top > *, .gx__foot > *, .gx__tint"), { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0.45)
        .add(() => g.querySelector(".gx__back")?.focus({ preventScroll: true }));
    } else if (g.style.visibility === "inherit" || g.style.visibility === "visible") {
      const tl = gsap.timeline();
      tl.to(g, { clipPath: `circle(0px at ${x} ${y})`, duration: 0.8, ease: "expo.inOut" }, 0)
        .to(h, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "expo.inOut" }, 0.1)
        .set(g, { autoAlpha: 0 })
        .add(() => opener.current?.focus({ preventScroll: true }));
    }
  }, [open]);

  // Escape cierra; un enlace con #explorar o #<tema> abre el grafo
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && open && !e.defaultPrevented) closeGraph(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeGraph]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "explorar" || HUB_IDS.includes(id)) openGraph(HUB_IDS.includes(id) ? id : null);
  }, [openGraph]);

  return (
    <>
      <div className="home__hero" ref={heroWrap}>
        <Hero onOpen={openGraph} hidden={open} />
      </div>
      <div
        className="home__graph"
        ref={graphWrap}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gx-title"
        aria-hidden={!open}
        inert={open ? undefined : ""}
      >
        <GraphExplorer active={open} onBack={closeGraph} />
      </div>
    </>
  );
}
