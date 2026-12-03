"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, ExternalLink, ShieldCheck, Info } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { publishedApplicationsData } from "@/data/applications";
import { ApplicationCard } from "@/components/applications/ApplicationCard";
import { siteConfig } from "@/data/site";

export function ApplicationsView() {
  const { dict } = useLocale();

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Ambient Cyan/Blue Glow */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-[#16D9FF]/12 blur-[130px]"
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
            <Smartphone className="h-3.5 w-3.5" />
            {dict.applicationsPage.badge}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.applicationsPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
            {dict.applicationsPage.subtitle}
          </p>
        </motion.div>

        {/* Flagship Official Google Play Developer Account Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="surface-card relative mt-12 overflow-hidden rounded-[2rem] p-7 sm:p-10"
        >
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#087CFF]/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#16D9FF]/10 px-3.5 py-1 text-xs font-bold text-[#16D9FF]">
                <ShieldCheck className="h-4 w-4" />
                <span className="ltr-inline">
                  {`Google Play Developer // ${siteConfig.googlePlayDeveloperId}`}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-primary-token sm:text-3xl">
                {dict.applicationsPage.developerProfileCardTitle}
              </h2>
              <p className="text-sm leading-relaxed text-secondary-token sm:text-base">
                {dict.applicationsPage.developerProfileCardSubtitle}
              </p>
              <p className="ltr-inline pt-1 font-mono text-xs text-[#16D9FF] break-all">
                {siteConfig.googlePlayDeveloperUrl}
              </p>
            </div>

            <a
              href={siteConfig.googlePlayDeveloperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-electric inline-flex shrink-0 items-center gap-2.5 rounded-full px-7 py-4 text-sm font-bold"
            >
              <span>{dict.applicationsPage.developerProfileCta}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Asset Configuration Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 text-xs leading-relaxed text-secondary-token sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
          <p>{dict.applicationsPage.assetPlaceholderNotice}</p>
        </div>

        {/* Published Applications Showcase List */}
        <div className="mt-12 space-y-10">
          {publishedApplicationsData.map((app) => (
            <ApplicationCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </div>
  );
}
