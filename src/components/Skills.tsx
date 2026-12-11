import { skills } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

export default function Skills() {
  const { t } = useLanguage();
  return (
    <div className="section skills-section">
      <header className="skills-head">
        <div>
          <p className="section__eyebrow">{t.skills.label}</p>
          <h2 className="section__title">{t.skills.title}</h2>
          <p className="section__lead">{t.skills.lead}</p>
        </div>
        <div className="skills-head__badge"><span>{skills.length}</span><small>{t.skills.techs}</small></div>
      </header>
      <div className="skills-grid">
        {skills.map((skill) => (
          <article key={skill.id} className={"skill skill--" + skill.level}>
            <div className="skill__head">
              <div className="skill__icon">{skill.name.slice(0, 2)}</div>
              <div>
                <h3 className="skill__name">{skill.name}</h3>
                <span className={"skill__pill skill__pill--" + skill.level}>{t.skills.levels[skill.level]}</span>
              </div>
            </div>
            <p className="skill__hint">{t.skills.hints[skill.id as keyof typeof t.skills.hints]}</p>
            <div className="skill__tags">{skill.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
      <div className="workflow">
        <div className="workflow__head">
          <p className="about__label">{t.skills.workflow}</p>
          <p>{t.skills.workflowLead}</p>
        </div>
        <div className="workflow__grid">
          {t.skills.tools.map((tool, i) => (
            <div key={tool.name} className="workflow__item">
              <span className="workflow__num">0{i + 1}</span>
              <strong>{tool.name}</strong>
              <small>{tool.hint}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
