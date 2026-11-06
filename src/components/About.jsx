import React from "react";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const a = t.about;

  const pillarTags = [
    ["YOLOv8n", "ByteTrack", "Wav2Vec 2.0", "PyTorch", "SHAP XAI"],
    ["ESP32", "Raspberry Pi 5", "C++", "Sensors", "Blynk.io"],
    ["Next.js 16", "React 19", "TypeScript", "Flutter", "Tailwind"],
    ["Docker", "Kubernetes", "Terraform", "Jenkins", "Looker Studio"],
  ];

  return (
    <section
      id="about"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {a.index} / PROFILE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {a.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-xl text-sm sm:text-base">
            {a.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {a.narrativeTitle}
            </h3>
            <div className="space-y-4 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
              <p>{a.story1}</p>
              <p>{a.story2}</p>
              <p>{a.story3}</p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0b1120] p-6 space-y-6">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 block">
                    {a.higherEdu}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                    {a.eduInstitution}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {a.eduDegree}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-xs font-mono font-bold text-blue-800 dark:text-blue-300 shrink-0">
                  {a.eduPeriod}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {a.eduDesc}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">
                {a.practiceTitle}
              </h4>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {a.practices.map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
                  >
                    <dt className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {item.name}
                    </dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                      {item.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-5">
            {a.pillarsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 dark:border-slate-800">
            {a.pillars.map((comp, index) => (
              <div
                key={comp.title}
                className="p-6 border-r border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0b1120]/50 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
                    01.{index + 1}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-2">
                    {comp.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">
                    {comp.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {pillarTags[index].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-[11px] font-mono font-medium border border-blue-200 dark:border-blue-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
