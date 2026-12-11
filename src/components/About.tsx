import { profile, skills } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  return (
    <div className="section about-section">
      <div className="about">
        <div className="about__panel">
          <p className="section__eyebrow">{t.about.label}</p>
          <h2 className="section__title">{t.about.title}</h2>
          <p className="about__role">{t.about.role}</p>
          <div className="about__copy">
            <p>{t.about.bio}</p>
            <p>{t.about.bio2}</p>
          </div>
          <div className="about__does">
            <p className="about__label">{t.about.doTitle}</p>
            <ul>{t.about.does.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <ul className="about__stats">
            {t.about.stats.map((s) => (
              <li key={s.label} className="stat">
                <strong className="stat__value">{s.value}</strong>
                <span className="stat__label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="about-card">
          <div className="about-card__top">
            <div className="about-card__avatar">RT</div>
            <div>
              <p className="about-card__status"><span className="about-card__dot" />{t.about.available}</p>
              <h3 className="about-card__name">{profile.name}</h3>
              <p className="about-card__role">{t.about.role}</p>
            </div>
          </div>
          <div className="about-card__now">
            <p className="about-card__label">{t.about.now}</p>
            <strong>{t.about.nowValue}</strong>
            <span>{t.about.nowHint}</span>
          </div>
          <p className="about-card__label">{t.about.focus}</p>
          <div className="about-card__stack">{skills.map((s) => <span key={s.id}>{s.name}</span>)}</div>
          <div className="about-card__footer">
            <a className="about-card__mail" href={"mailto:" + profile.email}>{profile.email}</a>
            <div className="about-card__socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
