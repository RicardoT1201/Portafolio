import { Suspense, lazy, useEffect } from "react";
import "./App.css";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { SectionProvider, useSection } from "./i18n/SectionContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CursorGlow from "./components/CursorGlow";

const Scene3D = lazy(() => import("./components/Scene3D"));

function Shell() {
  const { section } = useSection();
  const { t } = useLanguage();

  useEffect(() => {
    document.body.classList.add("is-locked");
    document.body.dataset.section = section;
    return () => document.body.classList.remove("is-locked");
  }, [section]);

  return (
    <>
      <div className="atmosphere" aria-hidden>
        <div className="atmosphere__silk" />
        <div className="atmosphere__glow" />
        <div className="atmosphere__vignette" />
        <div className="atmosphere__grain" />
      </div>
      <CursorGlow />
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      <div className="app-content app-content--locked">
        <Navbar />
        <main className="pages">
          <section className={"page" + (section === "home" ? " page--active" : "")} data-page="home">
            <Hero />
          </section>
          <section className={"page page--scroll" + (section === "about" ? " page--active" : "")} data-page="about">
            <div className="page__inner"><About /></div>
          </section>
          <section className={"page page--scroll" + (section === "skills" ? " page--active" : "")} data-page="skills">
            <div className="page__inner"><Skills /></div>
          </section>
          <section className={"page page--scroll" + (section === "projects" ? " page--active" : "")} data-page="projects">
            <div className="page__inner"><Projects /></div>
          </section>
          <section className={"page page--scroll" + (section === "contact" ? " page--active" : "")} data-page="contact">
            <div className="page__inner">
              <Contact />
            </div>
            <footer className="footer footer--bottom">
              <p>© {new Date().getFullYear()} <strong>Ricardo Tortoledo</strong> — {t.footer}</p>
            </footer>
          </section>
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SectionProvider>
        <Shell />
      </SectionProvider>
    </LanguageProvider>
  );
}



