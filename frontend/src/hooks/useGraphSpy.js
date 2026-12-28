import { useEffect, useRef, useState } from "react";

// Conecta una lista del panel con el grafo: el elemento [data-index] que se está
// leyendo es la rama encendida, y pedir una rama desplaza la lista hasta él.
// En escritorio se desplaza el panel; en una columna, la página del grafo.
const oneColumn = () => window.matchMedia("(max-width: 900px)").matches;

export function useGraphSpy(rootRef, { request, onActive, wheelRef, key }) {
  const [active, setActive] = useState(request?.index ?? 0);
  useEffect(() => { onActive?.(active); }, [active, onActive]);

  useEffect(() => {
    const root = rootRef.current;
    const panel = root?.closest(".gx__panel-body");
    const page = root?.closest(".home__graph");
    if (!panel || !page) return undefined;
    let raf = 0;
    const read = () => {
      raf = 0;
      const items = [...root.querySelectorAll("[data-index]")];
      if (!items.length) return;
      const box = oneColumn() ? page : panel;
      const max = box.scrollHeight - box.clientHeight;
      const top = box.getBoundingClientRect().top;
      // En el panel la línea de lectura baja con el avance: así el primero y el
      // último elemento también llegan a encenderse.
      // En la página va casi al centro y solo baja en el tramo final.
      const end = Math.max(0, Math.min(1, (box.scrollTop - max + 120) / 120));
      const at = box === panel ? (max > 0 ? box.scrollTop / max : 0) : 0.45 + end * 0.55;
      const line = top + box.clientHeight * at;
      let best = items[0];
      let gap = Infinity;
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = line < r.top ? r.top - line : Math.max(0, line - r.bottom);
        if (d < gap) { gap = d; best = el; }
      });
      setActive(Number(best.dataset.index));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    panel.addEventListener("scroll", onScroll, { passive: true });
    page.addEventListener("scroll", onScroll, { passive: true });
    if (wheelRef) wheelRef.current = (delta) => { panel.scrollTop += delta; };
    if (request?.index == null || key) onScroll();
    return () => {
      cancelAnimationFrame(raf);
      panel.removeEventListener("scroll", onScroll);
      page.removeEventListener("scroll", onScroll);
      if (wheelRef) wheelRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef, wheelRef, key]);

  // Una rama del grafo lleva a su elemento
  const mounted = useRef(false);
  useEffect(() => {
    const first = !mounted.current;
    mounted.current = true;
    const index = request?.index;
    if (index == null) return undefined;
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const root = rootRef.current;
        const el = root?.querySelector(`[data-index="${index}"]`);
        if (!el) return;
        const smooth = !first && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior = smooth ? "smooth" : "auto";
        if (oneColumn()) { el.scrollIntoView({ behavior, block: el.offsetHeight > window.innerHeight * 0.6 ? "start" : "center" }); return; }
        const panel = root.closest(".gx__panel-body");
        const max = panel.scrollHeight - panel.clientHeight;
        if (max <= 0) { setActive(index); return; }
        const r = el.getBoundingClientRect();
        const start = r.top - panel.getBoundingClientRect().top + panel.scrollTop;
        // k: cuánto avanza la línea de lectura por cada píxel desplazado
        const k = 1 + panel.clientHeight / max;
        // Centrado; si es más alto que el panel, desde su título. Siempre dentro
        // del tramo en que la línea de lectura cae sobre el elemento.
        const tall = r.height > panel.clientHeight * 0.8;
        const wanted = tall ? start - 16 : (start + r.height / 2) / k;
        panel.scrollTo({ top: Math.max((start + 8) / k, Math.min((start + r.height - 8) / k, wanted)), behavior });
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [request, rootRef]);

  return active;
}
