import { motion } from "framer-motion";
import { profile } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";
import { useSection } from "../i18n/SectionContext";

export default function Hero() {
  const { t } = useLanguage();
  const { go } = useSection();

  return (
    <div className="hero" id="top">
      <div className="hero__core">
        <motion.div
          className="hero__pills"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="hero-pill hero-pill--social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.8c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0022 12.26C22 6.58 17.52 2 12 2z" /></svg>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 6.5A2.44 2.44 0 114.5 4.06 2.44 2.44 0 016.94 6.5zM4.75 8.75h4.38V19.5H4.75zm6.13 0h4.2v1.46h.06a4.6 4.6 0 014.14-2.28c4.43 0 5.25 2.91 5.25 6.7V19.5h-4.38v-5.14c0-1.23-.02-2.8-1.71-2.8-1.71 0-1.97 1.33-1.97 2.71V19.5h-4.39z" /></svg>
            </a>
            <a href={"mailto:" + profile.email} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></svg>
            </a>
          </div>

          <div className="hero-pill">
            <span className="hero__pulse" />
            {t.hero.status}
          </div>

          <div className="hero-pill hero-pill--muted">
            {t.hero.role}
          </div>
        </motion.div>

        <motion.h1
          className="hero__brand"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>Ricardo</span>
          <span>Tortoledo</span>
        </motion.h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
        >
          <button type="button" className="btn btn--primary" onClick={() => go("projects")}>
            {t.hero.ctaProjects} <span aria-hidden>→</span>
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => go("contact")}>
            {t.hero.ctaContact}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

