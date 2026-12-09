import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useI18n } from "../../i18n";
import { HUB_IDS, requestHub } from "../graph/graphNav";
import "./Sidebar.css";

export default function Sidebar() {
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const onProjectsPage = location.pathname === "/proyectos";

  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutsideClick = (event) => {
      if (menuRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) {
        return;
      }

      setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  useEffect(() => {
    if (onProjectsPage) {
      setActive("proyectos");
      return undefined;
    }

    let currentHub = "proyectos";
    const onSelected = (e) => { currentHub = e.detail; setActive(e.detail); };
    window.addEventListener("graph:selected", onSelected);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id === "explorar" ? currentHub : entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ["inicio", "explorar"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("graph:selected", onSelected);
    };
  }, [onProjectsPage, location.pathname, t.nav]);

  const handleNavigate = (id) => {
    setOpen(false);

    if (onProjectsPage) {
      navigate(`/#${id}`);
      return;
    }

    if (HUB_IDS.includes(id)) {
      document.getElementById("explorar")?.scrollIntoView({ behavior: "smooth" });
      requestHub(id);
      setActive(id);
      return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <button
        ref={toggleRef}
        className="mobile-nav-toggle"
        aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        ref={menuRef}
        className={`sidebar ${open ? "sidebar--open" : ""}`}
        aria-label={t.a11y.mainNav}
      >
        <button
          className="sidebar__brand"
          onClick={() => handleNavigate("inicio")}
          aria-label={t.a11y.home}
        >
          <span className="sidebar__dot" />
          <span className="sidebar__brand-text">CSA</span>
        </button>

        <ul className="sidebar__list">
          {t.nav.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`sidebar__link ${active === id ? "sidebar__link--active" : ""}`}
                onClick={() => handleNavigate(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="sidebar__footer">
          <span className="sidebar__status">
            <span className="sidebar__status-dot" /> {t.sidebarStatus}
          </span>
        </div>
      </nav>
    </>
  );
}
