import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const Experience = () => {
  const [activeTab, setActiveTab] = useState("work");
  const { t } = useLanguage();
  const exp = t.experience;

  const currentList = activeTab === "work" ? exp.workList : exp.orgList;

  return (
    <section
      id="experience"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50 dark:bg-[#0b1120] border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {exp.index} / EXPERIENCE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {exp.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mt-2 text-sm sm:text-base">
              {exp.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={exp.title}
            className="inline-flex p-1 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700 self-start"
          >
            <button
              type="button"
              role="tab"
              id="tab-work"
              aria-selected={activeTab === "work"}
              aria-controls="panel-experience"
              onClick={() => setActiveTab("work")}
              className={`min-h-[44px] px-5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                activeTab === "work"
                  ? "bg-blue-700 dark:bg-blue-600 text-white"
                  : "text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
              }`}
            >
              {exp.tabWork}
            </button>
            <button
              type="button"
              role="tab"
              id="tab-org"
              aria-selected={activeTab === "org"}
              aria-controls="panel-experience"
              onClick={() => setActiveTab("org")}
              className={`min-h-[44px] px-5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                activeTab === "org"
                  ? "bg-blue-700 dark:bg-blue-600 text-white"
                  : "text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
              }`}
            >
              {exp.tabOrg}
            </button>
          </div>
        </div>

        <div
          id="panel-experience"
          role="tabpanel"
          aria-labelledby={activeTab === "work" ? "tab-work" : "tab-org"}
          className="divide-y divide-slate-200 dark:divide-slate-800"
        >
          {currentList.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <p className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                  {item.period}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                  {item.role}
                </h3>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.company}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {item.location} · {item.type}
                </p>
              </div>

              <div className="lg:col-span-8 bg-white dark:bg-[#111827] rounded-xl p-6 border border-slate-200 dark:border-slate-800">
                <ul className="space-y-2.5 text-slate-700 dark:text-slate-200 text-sm leading-relaxed mb-5 list-disc pl-5 marker:text-blue-700 dark:marker:text-blue-400">
                  {item.highlights.map((point, hIdx) => (
                    <li key={hIdx}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-mono font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
