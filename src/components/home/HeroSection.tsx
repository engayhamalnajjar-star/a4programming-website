"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Code2,
  Database,
  Smartphone,
  Cpu,
  ChevronDown,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { locale, dir, dict, localizedHref } = useLocale();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const containerRef = useRef<HTMLElement | null>(null);

  // Interactive 3D parallax state for the centerpiece & ambient spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const floatX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const supportingSubtext = {
    ar: "نبني تطبيقات وأنظمة برمجية تجمع بين الهندسة الدقيقة والتصميم الذكي.",
    en: "We engineer applications and software systems that unite precision architecture with intelligent design.",
    tr: "Hassas mühendislik ile akıllı tasarımı birleştiren uygulamalar ve yazılım sistemleri inşa ediyoruz.",
  };

  const orbitBadges = [
    {
      icon: Code2,
      code: "C# / ASP.NET Core",
      label: { ar: "تطوير مواقع الويب وأنظمة الأعمال", en: "Web, APIs & Enterprise", tr: "Web, API ve Kurumsal" },
      posClass: "top-4 -start-2 sm:top-6 sm:-start-6",
    },
    {
      icon: Smartphone,
      code: "Flutter & Dart",
      label: { ar: "تطبيقات الهواتف الذكية", en: "Cross-Platform Mobile", tr: "Mobil Uygulamalar" },
      posClass: "top-1/3 -end-2 sm:-end-8",
    },
    {
      icon: Database,
      code: "SQL Server & Firebase",
      label: { ar: "قواعد البيانات والسحابة", en: "Relational & Cloud Data", tr: "Veritabanı ve Bulut" },
      posClass: "bottom-8 -start-2 sm:bottom-10 sm:-start-6",
    },
  ];

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden border-b border-subtle-token pt-8 pb-12 sm:pt-14 sm:pb-16 lg:min-h-[92vh] lg:pt-16"
    >
      {/* Layered Cinematic Studio Lighting & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[62rem] -translate-x-1/2 rounded-full bg-[#087CFF]/18 blur-[130px]" />
        <div className="absolute top-1/4 -end-32 h-[28rem] w-[28rem] rounded-full bg-[#16D9FF]/14 blur-[120px]" />
        <div className="absolute bottom-0 -start-32 h-[24rem] w-[32rem] rounded-full bg-[#087CFF]/12 blur-[110px]" />

        {/* Subtle perspective radial horizon lines */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hero-circuit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#087CFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#16D9FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#DCE3EC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 180 H320 L380 240 H760"
            stroke="url(#hero-circuit-grad)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M1440 420 H1020 L950 490 H580"
            stroke="url(#hero-circuit-grad)"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="380" cy="240" r="3" fill="#16D9FF" opacity="0.6" />
          <circle cx="950" cy="490" r="3" fill="#087CFF" opacity="0.6" />
        </svg>
      </div>

      <div className="mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Expressive Editorial Typography & Magnetic CTAs (7 cols) */}
          <div className="relative z-10 lg:col-span-7">
            {/* Studio Identity Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#16D9FF]/30 bg-[#0A1222]/90 px-4 py-2 text-xs font-semibold text-[#DCE3EC] shadow-[0_0_30px_-6px_rgba(8,124,255,0.45)] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#16D9FF]" />
              <span>{dict.hero.badge}</span>
            </motion.div>

            {/* Large Expressive Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:text-[4.15rem] lg:leading-[1.12]"
            >
              <span className="block text-gradient-metallic">
                {dict.hero.titleLine1}
              </span>
              <span className="mt-2 block text-gradient-electric">
                {dict.hero.titleHighlight}
              </span>
            </motion.h1>

            {/* Primary Lead Statement */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-primary-token/90 sm:text-xl"
            >
              {supportingSubtext[locale]}
            </motion.p>

            {/* Technical Depth Context */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary-token sm:text-base"
            >
              {dict.hero.subtitle}
            </motion.p>

            {/* Magnetic-Style CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href={localizedHref("/projects")}
                className="btn-electric group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold tracking-wide"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>

              <Link
                href={localizedHref("/contact")}
                className="btn-metallic inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold tracking-wide"
              >
                <span>{dict.hero.secondaryCta}</span>
              </Link>
            </motion.div>

            {/* Architectural Telemetry Bar */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid grid-cols-1 gap-4 border-t border-subtle-token pt-8 sm:grid-cols-3"
            >
              {dict.hero.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/65 p-4 backdrop-blur-md transition-all duration-300 hover:border-[#16D9FF]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#16D9FF]">
                      {`0${idx + 1} // ${pillar.label}`}
                    </span>
                    <Cpu className="h-3.5 w-3.5 text-muted-token transition-colors group-hover:text-[#16D9FF]" />
                  </div>
                  <p className="mt-2 text-xl font-extrabold tracking-tight text-primary-token">
                    {pillar.value}
                  </p>
                  <p className="mt-1 text-xs text-secondary-token">{pillar.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Column 2: 3D-Inspired A4 Monogram & Geometric Sculpture Centerpiece (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            style={{ perspective: 1200 }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative aspect-square w-full"
            >
              {/* Deep Electric Blue Core Halo */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#087CFF]/35 via-[#16D9FF]/20 to-transparent blur-3xl"
                aria-hidden="true"
              />

              {/* Outer Octagonal Metallic Architectural Frame */}
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2.25rem] border border-[#DCE3EC]/20 bg-[#050914] shadow-[0_30px_90px_-15px_rgba(8,124,255,0.45)]">
                {/* 3D Octane Geometric Sculpture Backdrop */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/brand/hero-3d-sculpture.jpg"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-screen transition-transform duration-700 hover:scale-105"
                />

                {/* Radial Dark Vignette for Contrast */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#050914_92%)]"
                  aria-hidden="true"
                />

                {/* Animated Geometric Octagonal Rings SVG */}
                <svg
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute inset-0 h-full w-full p-5 opacity-80"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="a4-oct-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#16D9FF" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#087CFF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#DCE3EC" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="125,20 275,20 380,125 380,275 275,380 125,380 20,275 20,125"
                    fill="none"
                    stroke="url(#a4-oct-ring)"
                    strokeWidth="1.5"
                    strokeDasharray="12 6"
                  />
                  <polygon
                    points="140,48 260,48 352,140 352,260 260,352 140,352 48,260 48,140"
                    fill="none"
                    stroke="#DCE3EC"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                </svg>

                {/* Centerpiece Floating A4 Monogram Emblem */}
                <motion.div
                  style={{ x: floatX, y: floatY }}
                  className="relative z-20 flex flex-col items-center"
                >
                  <div className="relative flex h-44 w-44 items-center justify-center rounded-3xl border border-[#16D9FF]/45 bg-[#050914]/90 p-4 shadow-[0_0_60px_-5px_rgba(22,217,255,0.55)] backdrop-blur-xl sm:h-52 sm:w-52">
                    <div
                      className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-[#16D9FF]/40 via-transparent to-[#087CFF]/40 opacity-70"
                      aria-hidden="true"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={siteConfig.assetsGuide.logoPath}
                      alt="A4Programming Official Monogram"
                      className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_25px_rgba(8,124,255,0.65)]"
                    />
                  </div>

                  <div className="mt-4 rounded-full border border-[#DCE3EC]/20 bg-[#050914]/90 px-4 py-1 text-center backdrop-blur-md">
                    <span className="ltr-inline font-mono text-xs font-bold tracking-[0.2em] text-[#16D9FF]">
                      A4 • ARCHITECTURE
                    </span>
                  </div>
                </motion.div>

                {/* Bottom Technical Status Bar inside 3D Frame */}
                <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#050914]/85 px-3 py-2 text-[10px] backdrop-blur-md sm:inset-x-5 sm:bottom-4 sm:px-4 sm:py-2.5 sm:text-[11px]">
                  <span className="ltr-inline truncate font-mono font-semibold text-[#DCE3EC]">
                    SYS.CORE // ASP.NET CORE • FLUTTER • WEB
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[#16D9FF]">
                    <span className="h-2 w-2 rounded-full bg-[#16D9FF] shadow-[0_0_8px_#16D9FF]" />
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Floating Orbiting Telemetry Badges */}
              {orbitBadges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.code}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    className={`hidden sm:flex absolute z-30 items-center gap-3 rounded-2xl border border-[#DCE3EC]/20 bg-[#0A1222]/90 px-4 py-2.5 shadow-[0_16px_40px_-8px_rgba(2,5,12,0.9)] backdrop-blur-xl ${badge.posClass}`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#087CFF]/25 to-[#16D9FF]/20 text-[#16D9FF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="ltr-inline font-mono text-xs font-extrabold text-[#F8FAFC]">
                        {badge.code}
                      </p>
                      <p className="text-[11px] text-[#DCE3EC]/75">
                        {badge.label[locale]}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="mx-auto mt-10 flex flex-col items-center justify-center">
        <a
          href="#featured-work"
          aria-label="Scroll to content"
          className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-muted-token transition-colors hover:text-[#16D9FF]"
        >
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-[#DCE3EC]/25 p-1 transition-colors group-hover:border-[#16D9FF]/60">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-[#16D9FF]"
            />
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
