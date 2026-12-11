import { profile } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const cards = [
    { key: "email" as const, value: profile.email, href: "mailto:" + profile.email },
    { key: "linkedin" as const, value: "LinkedIn", href: profile.linkedin },
    { key: "github" as const, value: "GitHub", href: profile.github },
  ];
  return (
    <div className="section contact">
      <div className="contact__box">
        <p className="section__eyebrow">{t.contact.label}</p>
        <h2>{t.contact.title}</h2>
        <p>{t.contact.text}</p>
        <a className="btn btn--primary" href={"mailto:" + profile.email}>{t.contact.cta} →</a>
        <div className="contact__grid">
          {cards.map((c) => (
            <a key={c.key} className="contact-card" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noreferrer" : undefined}>
              <span>{t.contact[c.key]}</span>
              <strong>{c.value}</strong>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
