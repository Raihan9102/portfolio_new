import React from "react";
import { useLanguage } from "../context/LanguageContext";

const certTags = [
  ["DevOps", "CI/CD", "Docker", "Jenkins", "SonarQube", "Prometheus & Grafana"],
  ["Deep Learning", "Neural Networks", "Model Optimization"],
  ["Machine Learning", "AI Systems"],
  ["Python", "OOP", "Data Structures"],
  ["Data Science", "Statistical Analysis"],
  ["SQL", "Relational Schema"],
];

const Certifications = () => {
  const { t } = useLanguage();
  const c = t.certs;

  const certifications = c.list.map((cert, i) => ({
    ...cert,
    tags: certTags[i] || [],
  }));

  const featuredCerts = certifications.filter((item) => item.featured);
  const foundationalCerts = certifications.filter((item) => !item.featured);

  return (
    <section
      id="certifications"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {c.index} / CREDENTIALS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {c.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-xl text-sm sm:text-base">
            {c.subtitle}
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-4">
            {c.featuredLabel}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredCerts.map((cert) => (
              <article
                key={cert.title}
                className="rounded-xl p-6 sm:p-7 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0b1120] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-mono font-bold">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
                      {c.issuedLabel}: {cert.issueDate}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 mb-2 leading-snug">
                    {cert.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-5">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-4">
            {c.foundationalLabel}
          </h3>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 bg-slate-50/60 dark:bg-[#0b1120]">
            {foundationalCerts.map((cert) => (
              <div
                key={cert.title}
                className="p-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mt-0.5">
                    {cert.issuer}
                  </p>
                </div>

                <p className="lg:col-span-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cert.description}
                </p>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="inline-block text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-[#111827] px-2.5 py-1 rounded border border-slate-200 dark:border-slate-800">
                    {cert.validity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
