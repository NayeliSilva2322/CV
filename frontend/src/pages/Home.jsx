import { useEffect, useRef } from "react";
import { useI18n } from "../i18n";
import { useScrollCinema } from "../hooks/useScrollCinema";
import { useTilt } from "../hooks/useTilt";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Experience from "../components/sections/Experience";
import ProjectDeck from "../components/sections/ProjectDeck";
import SkillSphere from "../components/sections/SkillSphere";
import Research from "../components/sections/Research";
import ContactCV from "../components/sections/ContactCV";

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
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={rootRef} style={{ display: "contents" }}>
      <Hero />
      <ProjectDeck />
      <Experience />
      <SkillSphere />
      <Research />
      <About />
      <ContactCV />
    </div>
  );
}
