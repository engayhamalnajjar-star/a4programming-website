"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  UserCheck,
  Sparkles,
  Cpu,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { siteConfig } from "@/data/site";

export function AboutView() {
  const { locale, dir, dict, localizedHref } = useLocale();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const domainNodes = [
    {
      code: "NODE.01 // WEB & ENTERPRISE",
      icon: Code2,
      title: "C#, ASP.NET Core & .NET",
      text: {
        ar: "بناء مواقع وتطبيقات الويب، الواجهات البرمجية (APIs)، وتطبيقات سطح المكتب وأنظمة الأعمال بهيكلية طبقات واضحة.",
        en: "Web applications, REST APIs, desktop software, and business systems engineered with clean, layered architecture.",
        tr: "Temiz ve katmanlı mimariyle geliştirilen web siteleri, REST API'ler, masaüstü uygulamaları ve iş sistemleri.",
      },
    },
    {
      code: "NODE.02 // RELATIONAL",
      icon: Database,
      title: "SQL Server & Database Design",
      text: {
        ar: "تصميم قواعد بيانات علائقية متزنة، إدارة المعاملات، وتحسين أداء الاستعلامات والتقارير.",
        en: "Relational schema modeling, transactional safety, and high-performance query design.",
        tr: "İlişkisel şema modelleme, işlem güvenliği ve yüksek performanslı sorgu tasarımı.",
      },
    },
    {
      code: "NODE.03 // MOBILE",
      icon: Smartphone,
      title: "Flutter & Dart Mobile Apps",
      text: {
        ar: "بناء ونشر تطبيقات الهواتف الذكية بتجربة مستخدم حديثة ودعم تعدد اللغات.",
        en: "Developing and publishing mobile applications with responsive UI and multilingual support.",
        tr: "Duyarlı arayüz ve çok dilli destekle mobil uygulamalar geliştirme ve yayınlama.",
      },
    },
    {
      code: "NODE.04 // CLOUD & ARCH",
      icon: Layers,
      title: "Firebase & Software Architecture",
      text: {
        ar: "ربط الأنظمة بالخدمات السحابية والمزامنة اللحظية مع الحفاظ على فصل المسؤوليات البرمجية.",
        en: "Cloud synchronization, authentication, and modular software architecture across platforms.",
        tr: "Platformlar arası bulut senkronizasyonu, kimlik doğrulama ve modüler yazılım mimarisi.",
      },
    },
  ];

  const chapterLabels = [
    { ar: "تأسيس الرؤية الهندسية", en: "Engineering Foundation", tr: "Mühendislik Temeli" },
    { ar: "مواقع الويب وأنظمة سطح المكتب وقواعد البيانات", en: "Web, Enterprise & Relational Systems", tr: "Web, Kurumsal ve İlişkisel Sistemler" },
    { ar: "منظومة الهواتف الذكية والسحابة", en: "Cross-Platform Mobile & Cloud", tr: "Mobil ve Bulut Ekosistemi" },
  ];

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Ambient Background Lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#087CFF]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Manifesto Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
            <UserCheck className="h-3.5 w-3.5" />
            {dict.aboutPage.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.aboutPage.title}
          </h1>
          <p className="mt-6 text-lg font-medium leading-relaxed text-secondary-token sm:text-xl">
            {dict.aboutPage.lead}
          </p>
        </motion.div>

        {/* Cinematic Visual Split: 6+ Years Monolith + Editorial Story Chapters */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Editorial Narrative Chapters (7 cols) */}
          <div className="space-y-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-[#16D9FF]" />
              <h2 className="text-2xl font-extrabold text-primary-token">
                {dict.aboutPage.biographyTitle}
              </h2>
            </div>

            <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:start-5 before:w-px before:bg-gradient-to-b before:from-[#16D9FF] before:via-[#087CFF]/50 before:to-transparent">
              {dict.aboutPage.biographyParagraphs.map((para, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.55 }}
                  className="relative ps-14"
                >
                  <div className="absolute top-1 start-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#16D9FF]/40 bg-[#050914] font-mono text-xs font-bold text-[#16D9FF] shadow-[0_0_20px_-4px_rgba(22,217,255,0.5)]">
                    0{index + 1}
                  </div>
                  <div className="surface-card rounded-2xl p-6 sm:p-7">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#16D9FF]">
                      {chapterLabels[index]?.[locale]}
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-token sm:text-base">
                      {para}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: A4 Monolith & Verified Capabilities Matrix (5 cols) */}
          <div className="space-y-8 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="surface-card relative overflow-hidden rounded-[2rem] p-7 sm:p-8"
            >
              {/* 3D Sculpture Backdrop */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/brand/hero-3d-sculpture.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-64 w-64 object-cover opacity-25 mix-blend-screen"
              />

              {/* Brand Monogram & Experience Highlight */}
              <div className="relative z-10 flex items-center gap-5 border-b border-subtle-token pb-6">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#16D9FF]/40 bg-[#050914] p-2.5 shadow-[0_0_30px_-5px_rgba(22,217,255,0.55)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteConfig.assetsGuide.logoPath}
                    alt="A4Programming"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span className="ltr-inline font-mono text-xs font-bold tracking-widest text-[#16D9FF]">
                    10+ YEARS EXPERIENCE
                  </span>
                  <h2 className="ltr-inline mt-1 text-2xl font-extrabold text-primary-token">
                    {siteConfig.brandName}
                  </h2>
                  <p className="mt-0.5 text-xs text-secondary-token">
                    {siteConfig.tagline[locale]}
                  </p>
                </div>
              </div>

              {/* Verified Domains */}
              <h3 className="relative z-10 mt-6 font-mono text-xs font-bold uppercase tracking-wider text-[#DCE3EC]">
                {dict.aboutPage.verifiedDomainsTitle}
              </h3>
              <ul className="relative z-10 mt-4 space-y-3 text-sm text-secondary-token">
                {dict.aboutPage.verifiedDomains.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-8 flex flex-wrap gap-3 border-t border-subtle-token pt-6">
                <Link
                  href={localizedHref("/projects")}
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowIcon className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={localizedHref("/contact")}
                  className="btn-metallic inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
                >
                  <span>{dict.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Interactive Architectural Convergence Visualization (Non-Percentage) */}
        <div className="mt-20">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {domainNodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group surface-card relative overflow-hidden rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="ltr-inline font-mono text-[10px] font-bold tracking-widest text-[#16D9FF]">
                      {node.code}
                    </span>
                    <Cpu className="h-4 w-4 text-muted-token transition-colors group-hover:text-[#16D9FF]" />
                  </div>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#16D9FF]/30 bg-[#087CFF]/15 text-[#16D9FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="ltr-inline mt-4 text-base font-extrabold text-primary-token">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-secondary-token sm:text-sm">
                    {node.text[locale]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Core Engineering Principles */}
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary-token sm:text-3xl">
            {dict.aboutPage.corePillarsTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.aboutPage.corePillars.map((pillar, idx) => (
              <div key={idx} className="surface-card rounded-2xl p-6 sm:p-7">
                <span className="editorial-number ltr-inline text-4xl font-black">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-primary-token">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-secondary-token sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
