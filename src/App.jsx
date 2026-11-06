import React, { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";

const AppContent = () => {
  const [activeSection, setActiveSection] = useState("home");
  const { t } = useLanguage();

  useEffect(() => {
    let ticking = false;
    let rafId = null;

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(() => {
          const sections = [
            "home",
            "about",
            "experience",
            "projects",
            "skills",
            "certifications",
            "contact",
          ];
          const scrollPosition = window.scrollY + 180;
          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const { offsetTop, offsetHeight } = element;
              if (
                scrollPosition >= offsetTop &&
                scrollPosition < offsetTop + offsetHeight
              ) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-50 transition-colors duration-200 selection:bg-blue-700 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-blue-700 focus:text-white focus:font-semibold focus:shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <footer className="py-10 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-50">
              Muhammad Raihan Thaffan Hidayat
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {t.footer.degree}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span>Bekasi, Indonesia</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:raihan.rahmat2019@gmail.com"
              className="text-blue-700 dark:text-blue-400 hover:underline font-semibold py-2"
            >
              raihan.rahmat2019@gmail.com
            </a>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
