import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = ({ activeSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
    { id: "certifications", label: t.nav.certificates },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5"
      >
        <div className="flex items-center justify-between gap-3">
          <a
            href="#home"
            onClick={handleNavClick}
            className="inline-flex items-center gap-3 min-h-[44px] pr-2 rounded-lg group"
          >
            <span className="w-9 h-9 rounded-lg bg-blue-700 dark:bg-blue-600 flex items-center justify-center font-mono text-sm font-bold text-white group-hover:bg-blue-800 dark:group-hover:bg-blue-500 transition-colors">
              RT
            </span>
            <span className="flex flex-col text-left">
              <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 leading-tight">
                Raihan Thaffan
              </span>
              <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-tight">
                {t.nav.roleTag}
              </span>
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex items-center min-h-[44px] px-3.5 text-sm font-semibold rounded-lg transition-colors ${
                    isActive
                      ? "text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 border border-blue-300 dark:border-blue-800"
                      : "text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <div
              role="group"
              aria-label={t.nav.langLabel}
              className="inline-flex items-center bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`min-w-[44px] min-h-[40px] px-2.5 text-xs font-mono font-bold rounded-md transition-colors ${
                  lang === "en"
                    ? "bg-blue-700 dark:bg-blue-600 text-white"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`min-w-[44px] min-h-[40px] px-2.5 text-xs font-mono font-bold rounded-md transition-colors ${
                  lang === "id"
                    ? "bg-blue-700 dark:bg-blue-600 text-white"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-blue-600 dark:hover:border-blue-400 active:scale-[0.98] transition-all"
            >
              {theme === "dark" ? (
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.02 6.36l-.7-.7M6.34 6.34l-.7-.7m12.72 0l-.7.7M6.34 17.66l-.7.7M12 8a4 4 0 100 8 4 4 0 000-8z"
                  />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            <a
              href="/cv/Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
              download="Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
              className="hidden md:inline-flex items-center gap-2 min-h-[44px] px-4 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>{t.nav.resume}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
              className="sm:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
            >
              {theme === "dark" ? (
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.02 6.36l-.7-.7M6.34 6.34l-.7-.7m12.72 0l-.7.7M6.34 17.66l-.7.7M12 8a4 4 0 100 8 4 4 0 000-8z"
                  />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              className="min-h-[44px] px-3 inline-flex items-center gap-2 text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-400 dark:border-slate-600 rounded-lg text-xs font-bold hover:border-blue-600 dark:hover:border-blue-400 transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
              <span>{isMobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}</span>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-navigation-panel"
            className="xl:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 pb-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center min-h-[44px] px-4 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div
                role="group"
                aria-label={t.nav.langLabel}
                className="inline-flex items-center gap-1.5"
              >
                <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold mr-1">
                  {t.nav.langLabel}:
                </span>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`min-w-[44px] min-h-[44px] px-3 text-xs font-mono font-bold rounded-lg border transition-colors ${
                    lang === "en"
                      ? "bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-400 dark:border-slate-600"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  aria-pressed={lang === "id"}
                  className={`min-w-[44px] min-h-[44px] px-3 text-xs font-mono font-bold rounded-lg border transition-colors ${
                    lang === "id"
                      ? "bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-400 dark:border-slate-600"
                  }`}
                >
                  ID
                </button>
              </div>

              <a
                href="/cv/Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
                download="Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
                className="flex-1 sm:flex-initial min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>{t.nav.resume}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
