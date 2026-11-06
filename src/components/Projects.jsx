import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const projectAssetsById = {
  1: {
    tech: [
      "YOLOv8n",
      "ByteTrack",
      "Raspberry Pi 5",
      "PyTorch (FP16)",
      "OpenCV",
      "Picamera2",
      "Flask",
      "Firebase RTDB",
      "Flutter",
    ],
    image: "/asset/portfolio/ta_presentation.jpg",
    width: 1024,
    height: 768,
    demoLink: "https://youtu.be/PJBtC-95MzE",
    githubLink: null,
  },
  2: {
    tech: [
      "PyTorch",
      "Python",
      "Wav2Vec 2.0",
      "BiLSTM-MHA",
      "SHAP XAI",
      "Mel-Spectrogram",
      "MFCC",
      "Librosa",
      "Scikit-Learn",
    ],
    image: "/asset/portfolio/humic_mindvoice.jpg",
    width: 1024,
    height: 465,
    demoLink: null,
    githubLink: null,
  },
  3: {
    tech: [
      "ESP32",
      "C++",
      "Arduino IDE",
      "Ultrasonic Sensor",
      "Tilt Sensor",
      "Buzzer Alert",
      "Blynk.io Cloud",
    ],
    image: "/asset/portfolio/alat_bantu_tunanetra.jpeg",
    width: 3000,
    height: 4000,
    demoLink: null,
    githubLink: null,
  },
  4: {
    tech: [
      "React.js",
      "JavaScript (ES6+)",
      "CSS",
      "CoinGecko REST API",
      "Vercel",
    ],
    image: "/asset/portfolio/cryptomania.png",
    width: 1896,
    height: 748,
    demoLink: "https://cryptomania-app.vercel.app/",
    githubLink: "https://github.com/Raihan9102/crypto-mania",
  },
  5: {
    tech: [
      "Google Looker Studio",
      "AppSheet",
      "Budget Analytics",
      "Data Modeling",
      "Executive Reporting",
    ],
    image: "/asset/portfolio/pt_len_dashboard.png",
    width: 899,
    height: 606,
    demoLink: null,
    githubLink: null,
  },
  6: {
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase RLS",
      "Gemini Vision OCR",
      "Docker",
      "Jenkins CI/CD",
      "Playwright",
    ],
    image: "/asset/portfolio/mypundi.png",
    width: 976,
    height: 603,
    demoLink: "https://mypundi.my.id",
    githubLink: null,
  },
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const { t } = useLanguage();
  const proj = t.projects;
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const projects = proj.list.map((p) => {
    const asset = projectAssetsById[p.id] || {
      tech: [],
      image: "",
      width: 1024,
      height: 768,
      demoLink: null,
      githubLink: null,
    };
    return {
      ...p,
      ...asset,
    };
  });

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) || null;

  const filterOptions = ["All", "AI", "Web", "IoT", "Data"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tagCategory === activeFilter);

  const featuredList =
    activeFilter === "All"
      ? filteredProjects.filter((p) => p.featured)
      : filteredProjects;

  const supportingList =
    activeFilter === "All"
      ? filteredProjects.filter((p) => !p.featured)
      : [];

  const openModal = (projectId, triggerElement) => {
    lastTriggerRef.current = triggerElement || document.activeElement;
    setSelectedProjectId(projectId);
  };

  const closeModal = () => {
    setSelectedProjectId(null);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === "function") {
      setTimeout(() => lastTriggerRef.current?.focus(), 0);
    }
  };

  useEffect(() => {
    if (!selectedProjectId) return undefined;

    closeButtonRef.current?.focus();
    document.body.classList.add("no-scroll");

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
        if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === "function") {
          setTimeout(() => lastTriggerRef.current?.focus(), 0);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectId]);

  return (
    <section
      id="projects"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {proj.index} / PROJECTS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {proj.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mt-2 text-sm sm:text-base">
              {proj.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={proj.title}
            className="flex flex-wrap gap-2"
          >
            {filterOptions.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[44px] px-4 rounded-lg text-xs sm:text-sm font-bold border transition-colors ${
                    isSelected
                      ? "bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-blue-700 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400"
                  }`}
                >
                  {proj.filters[filter]}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0b1120] p-10 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
              {proj.emptyFilter}
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="min-h-[44px] px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
            >
              {proj.resetFilter}
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            <div>
              {activeFilter === "All" && (
                <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-5">
                  {proj.featuredLabel}
                </h3>
              )}
              <div className="space-y-6">
                {featuredList.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0b1120] grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-5 bg-slate-200 dark:bg-slate-800 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 overflow-hidden">
                      <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full relative">
                        <img
                          src={project.image}
                          alt={project.title}
                          width={project.width}
                          height={project.height}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#111827]">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-mono font-bold">
                            {project.badge}
                          </span>
                          <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                            {project.period}
                          </span>
                        </div>

                        <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug mb-1.5">
                          {project.title}
                        </h4>

                        <p className="text-xs sm:text-sm font-mono font-semibold text-blue-700 dark:text-blue-400 mb-3">
                          {project.metric}
                        </p>

                        <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed mb-5">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-mono font-medium text-slate-800 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => openModal(project.id, e.currentTarget)}
                          className="min-h-[44px] px-5 rounded-lg bg-blue-700 hover:bg-blue-800 active:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors"
                        >
                          {proj.inspectBtn}
                        </button>

                        {project.demoLink && (
                          <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400 text-xs sm:text-sm font-bold transition-colors"
                          >
                            <span>
                              {project.demoLink.includes("youtu")
                                ? proj.modalVideo
                                : proj.modalLiveDemo}
                            </span>
                            <svg
                              aria-hidden="true"
                              className="w-3.5 h-3.5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        )}

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-400 text-xs sm:text-sm font-bold transition-colors"
                          >
                            <span>{proj.modalGitHub}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {supportingList.length > 0 && (
              <div>
                <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-5">
                  {proj.archiveLabel}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {supportingList.map((project) => (
                    <article
                      key={project.id}
                      className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0b1120] flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800">
                          <img
                            src={project.image}
                            alt={project.title}
                            width={project.width}
                            height={project.height}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>

                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[11px] font-mono font-bold text-blue-700 dark:text-blue-400">
                              {project.badge}
                            </span>
                            <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                              {project.period}
                            </span>
                          </div>

                          <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug mb-2">
                            {project.title}
                          </h4>

                          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded text-[11px] font-mono font-medium text-slate-700 dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => openModal(project.id, e.currentTarget)}
                          className="min-h-[44px] px-4 rounded-lg bg-white dark:bg-[#111827] border border-slate-400 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400 text-xs font-bold transition-colors"
                        >
                          {proj.inspectBtn}
                        </button>

                        <div className="flex items-center gap-2">
                          {project.demoLink && (
                            <a
                              href={project.demoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] px-3.5 inline-flex items-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                            >
                              Live
                            </a>
                          )}
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${proj.modalGitHub}: ${project.title}`}
                              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white dark:bg-[#111827] border border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-400 transition-colors"
                            >
                              <svg
                                aria-hidden="true"
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                              </svg>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={closeModal}
            className="fixed inset-0 bg-slate-950/75 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#111827] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-300 dark:border-slate-700 shadow-2xl relative my-auto"
            >
              <div className="relative h-56 sm:h-72 overflow-hidden bg-slate-950">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  width={selectedProject.width}
                  height={selectedProject.height}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/20 pointer-events-none" />

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label={proj.modalClose}
                  className="absolute top-4 right-4 z-20 min-w-[44px] min-h-[44px] rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white flex items-center justify-center font-bold border border-slate-500"
                >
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <div className="absolute bottom-4 left-6 right-6 z-10">
                  <span className="px-2.5 py-1 rounded bg-blue-700 text-white text-xs font-mono font-bold inline-block">
                    {selectedProject.category} · {selectedProject.period}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="text-xl sm:text-2xl font-extrabold text-white mt-2 leading-snug"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-2 font-bold">
                    {proj.modalOverview}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-3 font-bold">
                    {proj.modalHighlights}
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-5 marker:text-blue-700 dark:marker:text-blue-400">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="leading-relaxed">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-3 font-bold">
                    {proj.modalStack}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 rounded text-xs font-mono font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.demoLink && (
                      <a
                        href={selectedProject.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-5 inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg font-bold text-sm transition-colors"
                      >
                        <span>
                          {selectedProject.demoLink.includes("youtu")
                            ? proj.modalVideo
                            : proj.modalLiveDemo}
                        </span>
                      </a>
                    )}
                    {selectedProject.githubLink && (
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-5 inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-900 dark:text-slate-100 font-bold text-sm transition-colors border border-slate-400 dark:border-slate-600"
                      >
                        {proj.modalGitHub}
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="min-h-[44px] px-5 rounded-lg border border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold transition-colors"
                  >
                    {proj.modalClose}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
