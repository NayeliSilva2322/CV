import { useEffect, useRef } from "react";
import { useI18n } from "../i18n";
import { useScrollCinema } from "../hooks/useScrollCinema";
import { useTilt } from "../hooks/useTilt";
import Hero from "../components/sections/Hero";
import GraphExplorer from "../components/graph/GraphExplorer";
import { HUB_IDS, requestHub } from "../components/graph/graphNav";

export default function Home() {
  const rootRef = useRef(null);
  const { lang } = useI18n();
  useScrollCinema(rootRef, [lang]);
  useTilt(rootRef, [lang]);

  // Si llegamos aquí desde otra página con un hash (ej. /#experiencia),
  // hacemos scroll hasta esa sección una vez que el layout está listo.
  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const raf = requestAnimationFrame(() => {
      if (HUB_IDS.includes(id)) {
        document.getElementById("explorar")?.scrollIntoView({ behavior: "smooth" });
        requestHub(id);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={rootRef} style={{ display: "contents" }}>
      <Hero />
      <GraphExplorer />
    </div>
  );
}
