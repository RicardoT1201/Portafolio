import { useLanguage } from "../i18n/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();
  return (
    <div className="section">
      <p className="section__eyebrow">{t.projects.label}</p>
      <h2 className="section__title">{t.projects.title}</h2>
      <p className="section__lead">{t.projects.lead}</p>
      <article className="featured">
        <div className="featured__copy">
          <span className="project-tag">{t.projects.featuredTag}</span>
          <h3>{t.projects.featuredTitle}</h3>
          <p>{t.projects.featuredText}</p>
          <ul className="featured__list">{t.projects.featuredHits.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div className="featured__stage">
          <div className="fake-app">
            <div className="fake-app__top"><span /><span /><span /><em>portfolio</em></div>
            <div className="fake-app__body">
              <div className="fake-app__cover" />
              <div className="fake-app__meta"><strong>RT Portfolio</strong><small>Software Developer</small></div>
              <div className="fake-app__sources"><span>Java</span><span>Python</span><span>Kotlin</span><span>MySQL</span></div>
            </div>
          </div>
        </div>
      </article>
      <div className="project-rows">
        {t.projects.items.map((p, i) => (
          <article key={p.title} className="project-row">
            <div className="project-row__index">0{i + 2}</div>
            <div className="project-row__main">
              <div className="project-row__top"><h3>{p.title}</h3><span>{p.tag}</span></div>
              <p>{p.text}</p>
              <ul className="project-row__hits">{p.meta.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
