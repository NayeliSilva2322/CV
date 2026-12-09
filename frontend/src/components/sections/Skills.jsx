import { useI18n } from "../../i18n";
import SectionHeading from "../ui/SectionHeading";
import "./Skills.css";

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="section skills">
      <SectionHeading index="04" title={t.sectionTitles.skills} />

      <dl className="skills__list">
        {t.skillGroups.map((group) => (
          <div className="skills__row" key={group.category}>
            <dt className="skills__head">
              <span className="skills__category">{group.category}</span>
              {group.note && <span className="skills__note">{group.note}</span>}
            </dt>
            <dd className="skills__body">
              <ul className="skills__core" aria-label={t.skillsUi.coreLabel}>
                {group.core.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {group.items.length > 0 && (
                <p className="skills__more">
                  <span className="skills__more-label">{t.skillsUi.moreLabel}:</span>{" "}
                  {group.items.join(", ")}
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
