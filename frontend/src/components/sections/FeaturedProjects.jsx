import { Link } from "react-router-dom";
import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import ProjectVisual from "../ui/ProjectVisual";
import "./FeaturedProjects.css";

export default function FeaturedProjects() {
  const { t } = useI18n();
  const { projects, projectsUi, sectionTitles } = t;

  return (
    <section id="proyectos" className="section featured">
      <SectionHeading index="03" title={sectionTitles.projects} />

      <ul className="featured__list">
        {projects.map((project) => (
          <li className="featured__item" key={project.id}>
            <Link to="/proyectos" className="featured__link" onClick={() => window.scrollTo({ top: 0 })}>
              <div className={`featured__visual project-card__visual--${project.visual}`} data-cinema="expand">
                {project.image ? (
                  <img src={project.image} alt="" loading="lazy" />
                ) : (
                  <ProjectVisual type={project.visual} />
                )}
              </div>
              <div className="featured__body">
                <div className="featured__head">
                  <h3>{project.title}</h3>
                  <span className="featured__period">{project.period}</span>
                </div>
                <p className="featured__summary">{project.summary || project.description}</p>
                <p className="featured__tags">{project.tags.join(" / ")}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/proyectos" className="featured__all" onClick={() => window.scrollTo({ top: 0 })}>
        {projectsUi.seeAllLabel}
      </Link>
    </section>
  );
}
