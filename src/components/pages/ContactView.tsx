"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Briefcase,
  ExternalLink,
  Info,
  AlertCircle,
  Send,
  Smartphone,
  Phone,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { siteConfig } from "@/data/site";

export function ContactView() {
  const { locale, dict } = useLocale();
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const allChannelsConfigured =
    siteConfig.contact.isEmailConfigured &&
    siteConfig.contact.isLinkedinConfigured;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftPrepared(true);
    if (siteConfig.contact.isEmailConfigured) {
      const subject = encodeURIComponent(
        formState.subject || `Contact from ${formState.name || "A4Programming Visitor"}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${siteConfig.contact.emailPlaceholder}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-[#087CFF]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
            <Mail className="h-3.5 w-3.5" />
            {dict.contactPage.badge}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.contactPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
            {dict.contactPage.subtitle}
          </p>
        </motion.div>

        {/* Central Configuration Notice (shown only when placeholders remain) */}
        {!allChannelsConfigured && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 text-xs leading-relaxed text-secondary-token sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
            <p>{dict.contactPage.configNote}</p>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels & Profiles */}
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-[2rem] p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-primary-token">
                {dict.contactPage.directChannelsTitle}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-secondary-token">
                {siteConfig.contact.availabilityLabel[locale]}
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 transition-colors hover:border-[#16D9FF]/40">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-primary-token">
                      <Mail className="h-4 w-4 text-[#16D9FF]" />
                      <span>{dict.contactPage.emailLabel}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${siteConfig.contact.isEmailConfigured
                          ? "bg-[#16D9FF]/15 text-[#16D9FF]"
                          : "bg-amber-500/10 text-amber-500"
                        }`}
                    >
                      {siteConfig.contact.isEmailConfigured
                        ? dict.contactPage.verifiedStatus
                        : dict.contactPage.placeholderStatus}
                    </span>
                  </div>
                  {siteConfig.contact.isEmailConfigured ? (
                    <a
                      href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                      className="ltr-inline mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#16D9FF] hover:underline break-all"
                    >
                      <span>{siteConfig.contact.emailPlaceholder}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <p className="ltr-inline mt-2 font-mono text-xs text-secondary-token break-all">
                      {siteConfig.contact.emailPlaceholder}
                    </p>
                  )}
                </div>

                {/* Phone */}
                {siteConfig.contact.isPhoneConfigured && siteConfig.contact.phone && (
                  <div className="rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 transition-colors hover:border-[#16D9FF]/40">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-xs font-bold text-primary-token">
                        <Phone className="h-4 w-4 text-[#16D9FF]" />
                        <span>{dict.contactPage.phoneLabel}</span>
                      </div>
                      <span className="rounded-full bg-[#16D9FF]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#16D9FF]">
                        {dict.contactPage.verifiedStatus}
                      </span>
                    </div>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      dir="ltr"
                      className="ltr-inline mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#16D9FF] hover:underline"
                    >
                      <span>{siteConfig.contact.phone}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                )}

                {/* Instagram */}
                {siteConfig.contact.isInstagramConfigured && siteConfig.contact.instagramUrl && (
                  <div className="rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 transition-colors hover:border-[#16D9FF]/40">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-xs font-bold text-primary-token">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="h-4 w-4 text-[#16D9FF]"
                        >
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                        <span>{dict.contactPage.instagramLabel}</span>
                      </div>
                      <span className="rounded-full bg-[#16D9FF]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#16D9FF]">
                        {dict.contactPage.verifiedStatus}
                      </span>
                    </div>
                    <a
                      href={siteConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ltr-inline mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#16D9FF] hover:underline break-all"
                    >
                      <span>@a4programming</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                )}

                {/* LinkedIn */}
                <div className="rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 transition-colors hover:border-[#16D9FF]/40">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-primary-token">
                      <Briefcase className="h-4 w-4 text-[#16D9FF]" />
                      <span>{dict.contactPage.linkedinLabel}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${siteConfig.contact.isLinkedinConfigured
                          ? "bg-[#16D9FF]/15 text-[#16D9FF]"
                          : "bg-amber-500/10 text-amber-500"
                        }`}
                    >
                      {siteConfig.contact.isLinkedinConfigured
                        ? dict.contactPage.verifiedStatus
                        : dict.contactPage.placeholderStatus}
                    </span>
                  </div>
                  {siteConfig.contact.isLinkedinConfigured ? (
                    <a
                      href={siteConfig.contact.linkedinUrlPlaceholder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ltr-inline mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#16D9FF] hover:underline break-all"
                    >
                      <span>{siteConfig.contact.linkedinUrlPlaceholder}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <p className="ltr-inline mt-2 font-mono text-xs text-secondary-token break-all">
                      {siteConfig.contact.linkedinUrlPlaceholder}
                    </p>
                  )}
                </div>

                {/* Official Google Play Developer Profile */}
                <div className="rounded-2xl border border-[#16D9FF]/35 bg-[#087CFF]/10 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-primary-token">
                      <Smartphone className="h-4 w-4 text-[#16D9FF]" />
                      <span>{dict.contactPage.googlePlayLabel}</span>
                    </div>
                    <span className="rounded-full bg-[#16D9FF]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#16D9FF]">
                      {dict.contactPage.verifiedStatus}
                    </span>
                  </div>
                  <a
                    href={siteConfig.googlePlayDeveloperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#16D9FF] hover:underline"
                  >
                    <span className="ltr-inline">
                      Google Play — {siteConfig.googlePlayDeveloperId}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Frontend-Only Contact Form */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-[2rem] p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-extrabold text-primary-token sm:text-2xl">
                  {dict.contactPage.formTitle}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-3.5 py-1 text-xs font-semibold text-[#16D9FF]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Static Mailto Client
                </span>
              </div>

              <p className="mt-3 rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 text-xs leading-relaxed text-secondary-token">
                {dict.contactPage.formDisclaimer}
              </p>

              <form onSubmit={handleFormSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-primary-token"
                    >
                      {dict.contactPage.nameField}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder={dict.contactPage.namePlaceholder}
                      className="mt-2 w-full rounded-xl border border-subtle-token bg-[var(--bg-secondary)] px-4 py-3 text-sm text-primary-token placeholder:text-muted-token focus:border-[#16D9FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-primary-token"
                    >
                      {dict.contactPage.emailField}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder={dict.contactPage.emailPlaceholder}
                      className="ltr-inline mt-2 w-full rounded-xl border border-subtle-token bg-[var(--bg-secondary)] px-4 py-3 text-sm text-primary-token placeholder:text-muted-token focus:border-[#16D9FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold text-primary-token"
                  >
                    {dict.contactPage.subjectField}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    placeholder={dict.contactPage.subjectPlaceholder}
                    className="mt-2 w-full rounded-xl border border-subtle-token bg-[var(--bg-secondary)] px-4 py-3 text-sm text-primary-token placeholder:text-muted-token focus:border-[#16D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-primary-token"
                  >
                    {dict.contactPage.messageField}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder={dict.contactPage.messagePlaceholder}
                    className="mt-2 w-full rounded-xl border border-subtle-token bg-[var(--bg-secondary)] px-4 py-3 text-sm text-primary-token placeholder:text-muted-token focus:border-[#16D9FF] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-electric inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{dict.contactPage.prepareEmailButton}</span>
                  </button>
                </div>

                {draftPrepared && (
                  <div
                    role="status"
                    className="mt-4 rounded-2xl border border-[#16D9FF]/35 bg-[#087CFF]/15 p-4 text-xs leading-relaxed text-primary-token"
                  >
                    {dict.contactPage.formPreviewMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
