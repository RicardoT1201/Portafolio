import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { useSection, type SectionId } from "../i18n/SectionContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { section, go } = useSection();
  const { lang, setLang, t } = useLanguage();

  const links: { id: SectionId; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  const navigate = (id: SectionId) => {
    setOpen(false);
    go(id);
  };

  return (
    <>
      <header className="nav">
        <button type="button" className="nav__brand" onClick={() => navigate("home")}>
          <span className="nav__mark">RT</span>
          <span className="nav__name">tortoledo</span>
        </button>

        <nav className="nav__links" aria-label="Main">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={"nav__link" + (section === link.id ? " nav__link--active" : "")}
              onClick={() => navigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <div className="lang-switch" role="group" aria-label="Language">
            <button type="button" className={"lang-switch__btn" + (lang === "es" ? " is-active" : "")} onClick={() => setLang("es")}>ES</button>
            <button type="button" className={"lang-switch__btn" + (lang === "en" ? " is-active" : "")} onClick={() => setLang("en")}>EN</button>
          </div>
          <button type="button" className="nav__cta" onClick={() => navigate("contact")}>{t.nav.talk}</button>
          <button type="button" className="icon-btn nav__menu" aria-label="Menu" onClick={() => setOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <button type="button" className="mobile-menu__close" onClick={() => setOpen(false)}>✕</button>
          {links.map((link) => (
            <button key={link.id} type="button" onClick={() => navigate(link.id)}>{link.label}</button>
          ))}
        </div>
      )}
    </>
  );
}
