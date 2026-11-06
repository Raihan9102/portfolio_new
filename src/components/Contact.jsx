import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const ct = t.contact;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (e) => {
    if (formStatus === "validation" || formStatus === "error") {
      setFormStatus(null);
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedSubject || !trimmedMessage) {
      setFormStatus("validation");
      return;
    }

    setFormStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mykdvypl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const contactChannels = [
    {
      title: ct.emailLabel,
      value: "raihan.rahmat2019@gmail.com",
      link: "mailto:raihan.rahmat2019@gmail.com",
    },
    {
      title: ct.phoneLabel,
      value: "+62 822-4626-9033",
      link: "https://wa.me/6282246269033",
    },
    {
      title: ct.locationLabel,
      value: ct.locationVal,
      link: null,
    },
    {
      title: ct.affilLabel,
      value: ct.affilVal,
      link: null,
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/muhammad-raihan-thaffan-hidayat/",
      icon: (
        <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      url: "https://github.com/Raihan9102",
      icon: (
        <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: "https://instagram.com/_raihanthaffan_",
      icon: (
        <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
  ];

  const inputClasses =
    "w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-white dark:bg-[#0b1120] border border-slate-500 dark:border-slate-500 hover:border-blue-700 dark:hover:border-blue-400 text-slate-900 dark:text-slate-50 placeholder:text-slate-600 dark:placeholder:text-slate-400 text-sm transition-colors";

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50 dark:bg-[#0b1120] pb-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2">
              {ct.index} / CONTACT
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              {ct.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-xl text-sm sm:text-base">
            {ct.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#111827] rounded-xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-5">
                {ct.infoTitle}
              </h3>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800">
                {contactChannels.map((channel) => (
                  <div key={channel.title} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400">
                      {channel.title}
                    </dt>
                    <dd className="mt-1">
                      {channel.link ? (
                        <a
                          href={channel.link}
                          target={channel.link.startsWith("http") ? "_blank" : undefined}
                          rel={
                            channel.link.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="inline-flex items-center min-h-[32px] text-sm sm:text-base font-bold text-blue-700 dark:text-blue-400 hover:underline break-all"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                          {channel.value}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-white dark:bg-[#111827] rounded-xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-4">
                {ct.socialTitle}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[44px] px-4 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-400 dark:border-slate-600 hover:border-blue-700 dark:hover:border-blue-400 text-slate-800 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors text-xs sm:text-sm font-bold"
                  >
                    {soc.icon}
                    <span>{soc.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#111827] rounded-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 mb-1.5">
                {ct.formTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
                {ct.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {ct.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={ct.namePlaceholder}
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {ct.emailInputLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={ct.emailPlaceholder}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {ct.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder={ct.subjectPlaceholder}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {ct.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={ct.messagePlaceholder}
                    className={`${inputClasses} py-3 resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full min-h-[46px] px-6 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold rounded-lg transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formStatus === "sending" ? (
                    <>
                      <svg
                        aria-hidden="true"
                        className="animate-spin h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>{ct.sending}</span>
                    </>
                  ) : (
                    <span>{ct.sendBtn}</span>
                  )}
                </button>

                {formStatus === "validation" && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/80 border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-semibold"
                  >
                    {ct.validationMsg}
                  </div>
                )}

                {formStatus === "success" && (
                  <div
                    role="status"
                    className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950 border border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm"
                  >
                    <p className="font-bold">{ct.successTitle}</p>
                    <p className="mt-0.5">{ct.successMsg}</p>
                  </div>
                )}

                {formStatus === "error" && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950 border border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-200 text-xs sm:text-sm"
                  >
                    <p className="font-bold">{ct.errorTitle}</p>
                    <p className="mt-0.5">{ct.errorMsg}</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
