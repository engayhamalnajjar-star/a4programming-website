"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Smartphone,
  Building2,
  Monitor,
  Sparkles,
  QrCode,
  ShieldCheck,
  Calculator,
  BookOpen,
  Users,
  Compass,
  Globe,
} from "lucide-react";
import { ProjectItem } from "@/types";
import { useLocale } from "@/i18n/LocaleContext";

const categoryIconMap = {
  web: Globe,
  mobile: Smartphone,
  desktop: Monitor,
  business: Building2,
  experimental: Sparkles,
};

function ProjectArtCanvas({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isEnterprise = project.category === "business" || project.category === "desktop";
  const bgArt = isEnterprise
    ? "/assets/projects/abstract-systems-art.jpg"
    : "/assets/projects/abstract-mobile-art.jpg";

  const hasCustomImage = Boolean(
    project.assetPath &&
    !project.assetPath.includes("-placeholder.svg") &&
    !imgFailed
  );

  // Domain-specific centerpiece icon & schematic code
  const getDomainVisual = () => {
    switch (project.id) {
      case "qrstudio":
        return {
          icon: QrCode,
          code: "QR.STUDIO // EDGE-D1",
          accent: "from-[#4F46E5] to-[#16D9FF]",
          ringLabel: "DYNAMIC QR MANAGEMENT PLATFORM",
        };
      case "bestrate-beatrate":
        return {
          icon: ShieldCheck,
          code: "FIN.LEDGER // ACID-CORE",
          accent: "from-[#087CFF] to-[#16D9FF]",
          ringLabel: "SYRIAN BANKING INTEGRATION",
        };
      case "lamma":
        return {
          icon: QrCode,
          code: "QR.PASS // REALTIME-SYNC",
          accent: "from-[#16D9FF] to-[#087CFF]",
          ringLabel: "EVENT INVITATION & CHECK-IN",
        };
      case "majma-al-thakireen":
        return {
          icon: Sparkles,
          code: "DHIKR.SYNC // OFFLINE-FIRST",
          accent: "from-[#16D9FF] to-[#38BDF8]",
          ringLabel: "COMMUNITY REMEMBRANCE",
        };
      case "moqawalaty":
        return {
          icon: Compass,
          code: "OPS.BUILD // ERP-CORE",
          accent: "from-[#087CFF] to-[#60A5FA]",
          ringLabel: "CONSTRUCTION MANAGEMENT",
        };
      case "tkkram":
        return {
          icon: Users,
          code: "NET.ASSIST // COMMUNITY",
          accent: "from-[#16D9FF] to-[#087CFF]",
          ringLabel: "ASSISTANCE MATCHING",
        };
      case "syrian-currency-converter":
        return {
          icon: Calculator,
          code: "FX.CALC // PRECISION-MATH",
          accent: "from-[#087CFF] to-[#16D9FF]",
          ringLabel: "SYP CURRENCY ENGINE",
        };
      case "learning-with-mayyar":
        return {
          icon: BookOpen,
          code: "EDU.MEDIA // MULTILINGUAL",
          accent: "from-[#16D9FF] to-[#087CFF]",
          ringLabel: "INTERACTIVE CHILD LEARNING",
        };
      default:
        return {
          icon: Layers,
          code: "SYS.ARCH // PRODUCTION",
          accent: "from-[#087CFF] to-[#16D9FF]",
          ringLabel: "SOFTWARE ARCHITECTURE",
        };
    }
  };

  const domain = getDomainVisual();
  const DomainIcon = domain.icon;

  return (
    <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl border border-[#DCE3EC]/15 bg-[#050914] sm:min-h-[360px]">
      {/* 3D Octane Abstract Artwork Layer */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bgArt}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-108"
      />

      {/* Atmospheric Gradient Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,217,255,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      {/* Abstract Architectural Vector Overlay */}
      <svg
        viewBox="0 0 600 400"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16D9FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#087CFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle
          cx="300"
          cy="185"
          r="115"
          fill="none"
          stroke={`url(#grad-${project.id})`}
          strokeWidth="1"
          strokeDasharray="8 6"
        />
        <circle
          cx="300"
          cy="185"
          r="78"
          fill="none"
          stroke="#DCE3EC"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <line
          x1="60"
          y1="185"
          x2="540"
          y2="185"
          stroke="#16D9FF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>

      {/* Top Telemetry Header inside Visual Stage */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
        <span className="ltr-inline rounded-full border border-white/15 bg-[#050914]/80 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#16D9FF] backdrop-blur-md">
          {domain.code}
        </span>
        <span className="ltr-inline font-mono text-[11px] text-[#DCE3EC]/70">
          /{project.slug}
        </span>
      </div>

      {/* Centerpiece Domain Sculpture Emblem or Real Uploaded Image */}
      <div className="relative z-10 my-8 flex flex-col items-center justify-center px-6 text-center sm:my-10">
        {hasCustomImage ? (
          <div
            className={`flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border border-[#16D9FF]/50 bg-gradient-to-br ${domain.accent} p-0.5 shadow-[0_0_55px_-6px_rgba(22,217,255,0.7)] transition-transform duration-500 group-hover:scale-110 sm:h-32 sm:w-32`}
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[1.35rem] bg-[#050914]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.assetPath}
                alt={project.title.en}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-3xl border border-[#16D9FF]/40 bg-gradient-to-br ${domain.accent} p-0.5 shadow-[0_0_50px_-6px_rgba(22,217,255,0.65)] transition-transform duration-500 group-hover:scale-110`}
          >
            <div className="flex h-full w-full items-center justify-center rounded-[1.35rem] bg-[#050914]/90 backdrop-blur-xl">
              <DomainIcon className="h-9 w-9 text-[#16D9FF]" />
            </div>
          </div>
        )}
        <span className="ltr-inline mt-4 font-mono text-[11px] font-bold tracking-[0.22em] text-[#DCE3EC]">
          {domain.ringLabel}
        </span>
      </div>

      {/* Bottom Stage Bar */}
      <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#050914]/85 px-4 py-2.5 backdrop-blur-md">
        <span className="text-[11px] font-medium text-[#DCE3EC]/85">
          {project.title.en}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((t) => (
            <span
              key={t}
              className="ltr-inline rounded-md border border-[#16D9FF]/25 bg-[#087CFF]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#16D9FF]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  index = 0,
  compact = false,
}: {
  project: ProjectItem;
  index?: number;
  compact?: boolean;
}) {
  const { locale, dict } = useLocale();
  const CategoryIcon = categoryIconMap[project.category] ?? Layers;
  const formattedNumber = String(index + 1).padStart(2, "0");
  const isReversed = index % 2 === 1;

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -5, y: nx * 5 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group surface-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10"
    >
      {/* Subtle Background Ambient Glow on Hover */}
      <div
        className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-[#087CFF]/10 blur-3xl transition-opacity duration-500 group-hover:bg-[#16D9FF]/20"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Visual Showcase Stage (6 cols) */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 0.25s ease-out",
          }}
          className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <ProjectArtCanvas project={project} />
        </div>

        {/* Editorial Case Study Content (6 cols) */}
        <div
          className={`flex flex-col justify-between lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"
            }`}
        >
          <div>
            {/* Top Row: Large Editorial Number + Status & Category Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="editorial-number ltr-inline text-5xl font-black leading-none sm:text-6xl">
                {formattedNumber}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold text-secondary-token">
                  <CategoryIcon className="h-3.5 w-3.5 text-[#16D9FF]" />
                  <span>{project.statusLabel[locale]}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${project.isPublishedApp
                    ? "border border-[#16D9FF]/40 bg-[#16D9FF]/10 text-[#16D9FF]"
                    : "border border-[#DCE3EC]/25 bg-[#DCE3EC]/10 text-[#DCE3EC]"
                    }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${project.isPublishedApp
                      ? "bg-[#16D9FF] shadow-[0_0_8px_#16D9FF]"
                      : "bg-[#DCE3EC]"
                      }`}
                  />
                  {project.isPublishedApp
                    ? dict.projectsPage.publishedBadge
                    : dict.projectsPage.developmentBadge}
                </span>

                {project.contributionType === "company" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-1 text-[11px] font-bold text-violet-300">
                    <Building2 className="h-3 w-3 shrink-0" />
                    <span>
                      {locale === "ar"
                        ? project.companyName
                          ? `عمل ضمن شركة • ${project.companyName}`
                          : "مشاركة تطوير (مشروع شركة)"
                        : locale === "tr"
                          ? project.companyName
                            ? `Şirket Projesi • ${project.companyName}`
                            : "Şirket Projesi (Katkı)"
                          : project.companyName
                            ? `Company Project • ${project.companyName}`
                            : "Company Project (Contributed)"}
                    </span>
                  </span>
                ) : project.contributionType === "personal" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#087CFF]/45 bg-[#087CFF]/15 px-3 py-1 text-[11px] font-bold text-[#16D9FF]">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span>
                      {locale === "ar"
                        ? project.companyName
                          ? `مشروع خاص • ${project.companyName}`
                          : "منتج خاص • A4Programming"
                        : locale === "tr"
                          ? project.companyName
                            ? `Kişisel Proje • ${project.companyName}`
                            : "Kişisel Ürün • A4Programming"
                          : project.companyName
                            ? `Personal Project • ${project.companyName}`
                            : "Personal Product • A4Programming"}
                    </span>
                  </span>
                ) : null}
              </div>
            </div>

            {/* Project Title & Subtitle */}
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-primary-token transition-colors group-hover:text-[#16D9FF] sm:text-3xl">
              {project.title[locale]}
            </h3>
            <p className="mt-2 text-base font-semibold text-[#087CFF] sm:text-lg">
              {project.subtitle[locale]}
            </p>

            {project.myRole?.[locale] && (
              <p
                className={`mt-2.5 inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-medium ${project.contributionType === "company"
                    ? "border-violet-400/25 bg-violet-500/10 text-violet-200"
                    : "border-[#16D9FF]/25 bg-[#087CFF]/10 text-[#DCE3EC]"
                  }`}
              >
                {project.contributionType === "company" ? (
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#16D9FF]" />
                )}
                <span>{project.myRole[locale]}</span>
              </p>
            )}

            {/* Narrative Description */}
            <p className="mt-4 text-sm leading-relaxed text-secondary-token sm:text-base">
              {compact ? project.summary[locale] : project.description[locale]}
            </p>

            {/* Key Capabilities */}
            <div className="mt-6 border-t border-subtle-token pt-5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#DCE3EC]">
                {dict.projectsPage.highlightsLabel}
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-secondary-token">
                {project.highlights[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Note Box */}
            {!compact && (
              <div className="mt-5 rounded-2xl border border-[#16D9FF]/20 bg-[#0A1222]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#16D9FF]">
                  <Cpu className="h-4 w-4" />
                  <span>{dict.projectsPage.architectureLabel}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary-token sm:text-sm">
                  {project.architectureNotes[locale]}
                </p>
              </div>
            )}
          </div>

          {/* Footer: Tech Stack & Google Play CTA */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-subtle-token pt-5">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="ltr-inline rounded-lg border border-subtle-token bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-semibold text-secondary-token transition-colors group-hover:border-[#16D9FF]/30 group-hover:text-primary-token"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{dict.projectsPage.visitWebsite}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {project.isPublishedApp && project.googlePlayUrl && (
                <a
                  href={project.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                >
                  <span>{dict.projectsPage.viewOnPlayStore}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
