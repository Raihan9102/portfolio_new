import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();
  const sk = t.skills;
  const [selectedKey, setSelectedKey] = useState("0-0");

  const clusters = sk.clusters;
  const [activeClusterIdx, activeSkillIdx] = selectedKey.split("-").map(Number);
  const activeCluster = clusters[activeClusterIdx] || clusters[0];
  const activeSkill =
    activeCluster?.skills[activeSkillIdx] || clusters[0].skills[0];

  return (
    <section
      id="skills"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50 dark:bg-[#0b1120] border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {sk.index} / CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {sk.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-xl text-sm sm:text-base">
            {sk.subtitle}
          </p>
        </div>

        <div
          aria-live="polite"
          className="mb-8 rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#111827] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 uppercase">
                {sk.activeLabel}:
              </span>
              <span className="text-base font-extrabold text-slate-900 dark:text-slate-50">
                {activeSkill.name}
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-xs font-mono font-semibold text-blue-800 dark:text-blue-300">
                {activeSkill.level}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeSkill.desc}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 shrink-0">
            {activeCluster.category}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clusters.map((cluster, cIdx) => (
            <div
              key={cluster.category}
              className="bg-white dark:bg-[#111827] rounded-xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                    {cluster.category}
                  </h3>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                    04.{cIdx + 1}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
                  {cluster.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {cluster.skills.map((skill, sIdx) => {
                    const key = `${cIdx}-${sIdx}`;
                    const isSelected = selectedKey === key;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedKey(key)}
                        className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors text-left ${
                          isSelected
                            ? "bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600"
                            : "bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-blue-700 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400"
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
