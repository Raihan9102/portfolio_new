import React from "react";
import { useLanguage } from "../context/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  const heroImgRef = React.useCallback((node) => {
    if (node) node.setAttribute("fetchpriority", "high");
  }, []);

  const quickStats = [
    {
      label: t.hero.stats.internships.label,
      value: "2",
      sub: t.hero.stats.internships.sub,
    },
    {
      label: t.hero.stats.projects.label,
      value: "6",
      sub: t.hero.stats.projects.sub,
    },
    {
      label: t.hero.stats.certs.label,
      value: "6",
      sub: t.hero.stats.certs.sub,
    },
    {
      label: t.hero.stats.focus.label,
      value: "4",
      sub: t.hero.stats.focus.sub,
    },
  ];

  return (
    <section
      id="home"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col text-left">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
                />
                {t.hero.status}
              </span>
              <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                {t.hero.academic}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-50 leading-tight tracking-tight mb-3">
              {t.hero.greeting}
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-blue-700 dark:text-blue-400 leading-snug mb-4 max-w-2xl">
              {t.hero.headline}
            </p>

            <p className="font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
              {t.hero.specialization}
            </p>

            <div className="space-y-3 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
              <p>{t.hero.bio1}</p>
              <p>{t.hero.bio2}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="min-h-[46px] px-6 inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold rounded-lg shadow-sm transition-colors text-sm"
              >
                <span>{t.hero.viewProjects}</span>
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
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>

              <a
                href="/cv/Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
                download="Muhammad_Raihan_Thaffan_Hidayat_CV.pdf"
                className="min-h-[46px] px-5 inline-flex items-center justify-center gap-2 bg-white dark:bg-[#111827] rounded-lg font-bold text-slate-900 dark:text-slate-100 border border-slate-400 dark:border-slate-600 hover:border-blue-700 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400 active:scale-[0.99] transition-all text-sm"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4 text-blue-700 dark:text-blue-400"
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
                <span>{t.hero.downloadCV}</span>
              </a>

              <a
                href="#contact"
                className="min-h-[46px] px-4 inline-flex items-center justify-center rounded-lg font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors text-sm"
              >
                {t.hero.getInTouch}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[340px] sm:max-w-[370px] rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] shadow-md">
              <div className="aspect-[834/1024] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  ref={heroImgRef}
                  src="/asset/portfolio/raihan_formal.jpg"
                  alt="Formal portrait of Muhammad Raihan Thaffan Hidayat"
                  width="834"
                  height="1024"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-white dark:bg-[#111827]">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-50">
                    M. Raihan Thaffan Hidayat
                  </p>
                  <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    {t.hero.portraitCaption}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-[11px] font-mono font-semibold text-blue-800 dark:text-blue-300">
                  Bekasi, ID
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6">
          {quickStats.map((stat) => (
            <div key={stat.label} className="text-left">
              <dt className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                {stat.label}
              </dt>
              <dd className="mt-1 flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-blue-700 dark:text-blue-400">
                  {stat.value}
                </span>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  {stat.sub}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
