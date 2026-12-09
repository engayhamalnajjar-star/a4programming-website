"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Globe2,
  Smartphone,
  Check,
  FolderKanban,
  Layers,
  Sparkles,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PublishedApplication } from "@/types";
import { useLocale } from "@/i18n/LocaleContext";

const screenSlideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "18%" : "-18%",
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: "0%",
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-18%" : "18%",
    opacity: 0,
    scale: 0.96,
  }),
};

export function ApplicationCard({
  app,
  compact = false,
}: {
  app: PublishedApplication;
  compact?: boolean;
}) {
  const { locale, dict } = useLocale();
  const [[activeScreenIdx, slideDirection], setScreenState] = useState<
    [number, number]
  >([0, 1]);
  const [iconFailed, setIconFailed] = useState(false);
  const [loadedScreenshots, setLoadedScreenshots] = useState<
    Record<string, boolean>
  >({});
  const screens = app.screenshotPlaceholders[locale];
  const uploadedScreenshots = useMemo(
    () => (app.screenshots ?? []).filter(Boolean),
    [app.screenshots]
  );
  const hasRealScreenshots = uploadedScreenshots.length > 0;
  const totalScreens = hasRealScreenshots
    ? uploadedScreenshots.length
    : screens.length;
  const safeScreenIdx = Math.min(activeScreenIdx, Math.max(totalScreens - 1, 0));
  const activeScreenshotSrc = hasRealScreenshots
    ? uploadedScreenshots[safeScreenIdx]
    : "";
  const isCurrentScreenshotLoaded = Boolean(
    activeScreenshotSrc && loadedScreenshots[activeScreenshotSrc]
  );

  useEffect(() => {
    if (!hasRealScreenshots || typeof window === "undefined") return;
    let cancelled = false;

    uploadedScreenshots.forEach((src) => {
      const img = new window.Image();
      const markLoaded = () => {
        if (!cancelled) {
          setLoadedScreenshots((prev) =>
            prev[src] ? prev : { ...prev, [src]: true }
          );
        }
      };
      img.onload = markLoaded;
      img.src = src;
      if (img.complete) {
        markLoaded();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [hasRealScreenshots, uploadedScreenshots]);

  const selectScreen = (nextIdx: number, explicitDir?: number) => {
    if (totalScreens <= 1) return;
    const bounded = ((nextIdx % totalScreens) + totalScreens) % totalScreens;
    if (bounded === safeScreenIdx) return;
    const dir = explicitDir ?? (bounded > safeScreenIdx ? 1 : -1);
    setScreenState([bounded, dir]);
  };
  const hasRealIcon = Boolean(
    app.iconAssetPath &&
    !app.iconAssetPath.endsWith("-icon.svg") &&
    !iconFailed
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group surface-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-8"
    >
      {/* Top corner ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-[#087CFF]/15 blur-3xl transition-opacity duration-500 group-hover:bg-[#16D9FF]/25"
        aria-hidden="true"
      />

      <div className={compact ? "space-y-5" : "grid grid-cols-1 gap-8 xl:grid-cols-12"}>
        {/* Left/Main Column: App Identity, Description & Features */}
        <div className={compact ? "" : "xl:col-span-7 flex flex-col justify-between"}>
          <div>
            {/* App Icon + Category + Store Badge */}
            <div className="flex items-start gap-4">
              <div
                className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#16D9FF]/40 bg-[#050914] shadow-[0_0_30px_-5px_rgba(8,124,255,0.55)]"
                aria-label={`${app.name[locale]} icon`}
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#087CFF]/30 via-transparent to-[#16D9FF]/30"
                  aria-hidden="true"
                />
                {hasRealIcon ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={app.iconAssetPath}
                    alt={app.name[locale]}
                    onError={() => setIconFailed(true)}
                    className="relative z-10 h-full w-full object-cover"
                  />
                ) : (
                  <span className="ltr-inline relative z-10 font-mono text-xl font-black tracking-tight text-gradient-electric">
                    {app.iconPlaceholder}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3 py-0.5 text-[11px] font-semibold text-secondary-token">
                    <FolderKanban className="h-3 w-3 text-[#16D9FF]" />
                    {app.category[locale]}
                  </span>
                  {app.isPublished !== false && app.googlePlayUrl ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#16D9FF]/35 bg-[#16D9FF]/10 px-3 py-0.5 text-[11px] font-bold text-[#16D9FF]">
                      <Smartphone className="h-3 w-3" />
                      Google Play
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-0.5 text-[11px] font-bold text-amber-300">
                      <Smartphone className="h-3 w-3" />
                      {app.statusLabel?.[locale] ?? "In Development"}
                    </span>
                  )}
                  {app.appStoreStatusLabel && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE3EC]/25 bg-[#DCE3EC]/10 px-3 py-0.5 text-[11px] font-semibold text-[#DCE3EC]">
                      {app.appStoreStatusLabel[locale]}
                    </span>
                  )}
                  {app.contributionType === "company" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-0.5 text-[11px] font-bold text-violet-300">
                      <Building2 className="h-3 w-3 shrink-0" />
                      <span>
                        {locale === "ar"
                          ? app.companyName
                            ? `عمل ضمن شركة • ${app.companyName}`
                            : "مشاركة تطوير (مشروع شركة)"
                          : locale === "tr"
                          ? app.companyName
                            ? `Şirket Projesi • ${app.companyName}`
                            : "Şirket Projesi"
                          : app.companyName
                          ? `Company App • ${app.companyName}`
                          : "Company App (Contributed)"}
                      </span>
                    </span>
                  ) : app.contributionType === "personal" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#087CFF]/45 bg-[#087CFF]/15 px-3 py-0.5 text-[11px] font-bold text-[#16D9FF]">
                      <Sparkles className="h-3 w-3 shrink-0" />
                      <span>
                        {locale === "ar"
                          ? app.companyName
                            ? `تطبيق خاص • ${app.companyName}`
                            : "منتج خاص • A4Programming"
                          : locale === "tr"
                          ? app.companyName
                            ? `Kişisel Uygulama • ${app.companyName}`
                            : "Kişisel Ürün • A4Programming"
                          : app.companyName
                          ? `Personal App • ${app.companyName}`
                          : "Personal Product • A4Programming"}
                      </span>
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-primary-token transition-colors group-hover:text-[#16D9FF] sm:text-2xl">
                  {app.name[locale]}
                </h3>

                {app.myRole?.[locale] && (
                  <p
                    className={`mt-2 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-[11px] font-medium ${
                      app.contributionType === "company"
                        ? "border-violet-400/25 bg-violet-500/10 text-violet-200"
                        : "border-[#16D9FF]/25 bg-[#087CFF]/10 text-[#DCE3EC]"
                    }`}
                  >
                    {app.contributionType === "company" ? (
                      <Building2 className="h-3 w-3 shrink-0 text-violet-300" />
                    ) : (
                      <Sparkles className="h-3 w-3 shrink-0 text-[#16D9FF]" />
                    )}
                    <span>{app.myRole[locale]}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-relaxed text-secondary-token sm:text-base">
              {compact ? app.shortDescription[locale] : app.fullDescription[locale]}
            </p>

            {/* Supported Languages + Platforms */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-token">
                <Globe2 className="h-3.5 w-3.5 text-[#16D9FF]" />
                {dict.applicationsPage.supportedLanguagesLabel}:
              </span>
              {app.supportedLanguages[locale].map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3 py-0.5 text-xs font-semibold text-primary-token"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* Core Features List */}
            <div className="mt-6 border-t border-subtle-token pt-5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#DCE3EC]">
                {dict.applicationsPage.featuresTitle}
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-secondary-token">
                {app.features[locale].map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack + Play Store Link (shown inside left column on full view) */}
          {!compact && (
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-subtle-token pt-5">
              <div className="flex flex-wrap gap-2">
                {app.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="ltr-inline rounded-lg border border-subtle-token bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-semibold text-secondary-token"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {app.isPublished !== false && app.googlePlayUrl ? (
                <a
                  href={app.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                >
                  <span>{dict.applicationsPage.openInPlayStore}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300">
                  <span>{app.statusLabel?.[locale] ?? "In Development"}</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Interactive Smartphone Device Mockup Stage */}
        {!compact && (
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[#DCE3EC]/15 bg-[#050914] p-5 xl:col-span-5">
            <div className="flex w-full items-center justify-between text-[11px] text-muted-token">
              <span className="ltr-inline font-mono text-[#16D9FF]">
                {`DEVICE.PREVIEW // ${String(safeScreenIdx + 1).padStart(2, "0")}`}
              </span>
              <span className="ltr-inline font-mono">ANDROID • FLUTTER</span>
            </div>

            {/* Sleek Modern Flagship Smartphone Frame */}
            <div className="relative my-5 w-full max-w-[272px] rounded-[2.6rem] border-[2px] border-[#DCE3EC]/35 bg-gradient-to-b from-[#162036] via-[#0a1020] to-[#050914] p-[7px] shadow-[0_28px_70px_-14px_rgba(8,124,255,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
              {/* Subtle Metallic Side Hardware Buttons */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-24 -end-[3px] h-12 w-[3px] rounded-e-sm bg-[#DCE3EC]/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-20 -start-[3px] h-8 w-[3px] rounded-s-sm bg-[#DCE3EC]/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-32 -start-[3px] h-12 w-[3px] rounded-s-sm bg-[#DCE3EC]/25"
              />

              {/* Screen Display Area */}
              {hasRealScreenshots ? (
                <div
                  dir="ltr"
                  className="relative aspect-[9/19] w-full overflow-hidden rounded-[2.15rem] border border-white/10 bg-[#050914]"
                >
                  {/* Smooth shimmer placeholder while an uncached screenshot is loading */}
                  {!isCurrentScreenshotLoaded && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-[#0a1428] via-[#050914] to-[#0d1c38]"
                    >
                      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#16D9FF]/25 border-t-[#16D9FF]" />
                    </div>
                  )}

                  <AnimatePresence initial={false} custom={slideDirection}>
                    <motion.img
                      key={activeScreenshotSrc}
                      src={activeScreenshotSrc}
                      alt={`${app.name[locale]} screenshot ${safeScreenIdx + 1}`}
                      custom={slideDirection}
                      variants={screenSlideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.28, ease: "easeOut" },
                        scale: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                      }}
                      drag={totalScreens > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -45 || info.velocity.x < -300) {
                          selectScreen(safeScreenIdx + 1, 1);
                        } else if (info.offset.x > 45 || info.velocity.x > 300) {
                          selectScreen(safeScreenIdx - 1, -1);
                        }
                      }}
                      onLoad={() =>
                        setLoadedScreenshots((prev) =>
                          prev[activeScreenshotSrc]
                            ? prev
                            : { ...prev, [activeScreenshotSrc]: true }
                        )
                      }
                      className="absolute inset-0 h-full w-full cursor-grab select-none bg-[#050914] object-contain active:cursor-grabbing"
                      draggable={false}
                    />
                  </AnimatePresence>

                  {/* Subtle Prev / Next Overlay Controls */}
                  {totalScreens > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => selectScreen(safeScreenIdx - 1, -1)}
                        aria-label="Previous screenshot"
                        className="absolute start-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050914]/70 text-[#DCE3EC] opacity-80 backdrop-blur-md transition-all hover:border-[#16D9FF]/60 hover:bg-[#087CFF]/30 hover:text-white hover:opacity-100"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectScreen(safeScreenIdx + 1, 1)}
                        aria-label="Next screenshot"
                        className="absolute end-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050914]/70 text-[#DCE3EC] opacity-80 backdrop-blur-md transition-all hover:border-[#16D9FF]/60 hover:bg-[#087CFF]/30 hover:text-white hover:opacity-100"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="relative flex aspect-[9/19] w-full flex-col justify-between overflow-hidden rounded-[2.15rem] border border-white/10 bg-[#050914] p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/projects/abstract-mobile-art.jpg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050914]/60 via-[#050914]/40 to-[#050914]/95"
                    aria-hidden="true"
                  />

                  {/* Top App Bar inside Mockup */}
                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="ltr-inline font-mono text-[10px] font-bold text-[#16D9FF]">
                      {`${app.iconPlaceholder} // UI`}
                    </span>
                    <Sparkles className="h-3 w-3 text-[#16D9FF]" />
                  </div>

                  {/* Animated Screen State Label */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={safeScreenIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 my-auto flex flex-col items-center text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[#16D9FF]/40 bg-[#087CFF]/20 text-[#16D9FF] shadow-[0_0_24px_rgba(22,217,255,0.4)]">
                        {hasRealIcon ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={app.iconAssetPath}
                            alt={app.name[locale]}
                            onError={() => setIconFailed(true)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Layers className="h-6 w-6" />
                        )}
                      </div>
                      <p className="mt-3 text-xs font-bold leading-snug text-[#F8FAFC]">
                        {screens[safeScreenIdx]}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Abstract Bottom Navigation inside Phone Mockup */}
                  <div className="relative z-10 space-y-2">
                    <div className="h-1.5 w-2/3 rounded-full bg-[#16D9FF]/40" />
                    <div className="h-1.5 w-1/2 rounded-full bg-white/20" />
                    <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-white/30" />
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Screen Selector Pills */}
            <div className="flex w-full flex-col gap-1.5">
              {!hasRealScreenshots && (
                <p className="text-center text-[11px] text-muted-token">
                  {dict.applicationsPage.screenshotsTitle}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {Array.from({ length: totalScreens }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectScreen(idx)}
                    className={`min-w-[3.25rem] flex-1 rounded-lg py-1.5 font-mono text-[10px] font-bold transition-all ${
                      safeScreenIdx === idx
                        ? "border border-[#16D9FF]/60 bg-[#087CFF]/25 text-[#16D9FF] shadow-[0_0_16px_-4px_rgba(22,217,255,0.45)]"
                        : "border border-white/10 bg-white/5 text-muted-token hover:text-white"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Compact Footer (used on Home page preview) */}
      {compact && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-subtle-token pt-4">
          <div className="flex flex-wrap gap-1.5">
            {app.technologies.map((tech) => (
              <span
                key={tech}
                className="ltr-inline rounded-lg border border-subtle-token bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-semibold text-secondary-token"
              >
                {tech}
              </span>
            ))}
          </div>

          {app.isPublished !== false && app.googlePlayUrl ? (
            <a
              href={app.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-electric inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              <span>{dict.applicationsPage.openInPlayStore}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300">
              <span>{app.statusLabel?.[locale] ?? "In Development"}</span>
            </span>
          )}
        </div>
      )}
    </motion.article>
  );
}
