import { useEffect } from "react";
import { gsap } from "gsap";

// Inclinación 3D sutil que sigue al mouse sobre los elementos [data-tilt].
// Solo con puntero fino (mouse) y sin "reducir movimiento".
export function useTilt(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return undefined;
    const els = Array.from(root.querySelectorAll("[data-tilt]"));
    const handlers = els.map((el) => {
      gsap.set(el, { transformPerspective: 700 });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotationY: px * 14, rotationX: -py * 12, y: -4, duration: 0.35, ease: "power2.out" });
      };
      const leave = () => gsap.to(el, { rotationY: 0, rotationX: 0, y: 0, duration: 0.5, ease: "power2.out" });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
    return () => handlers.forEach((off) => off());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
