"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ApplicationCard } from "@/components/applications/ApplicationCard";
import { BlogCard } from "@/components/blog/BlogCard";
import { projectsData } from "@/data/projects";
import { publishedApplicationsData } from "@/data/applications";
import { skillGroupsData } from "@/data/skills";
import { blogArticlesData } from "@/data/blog";
import { siteConfig } from "@/data/site";

export function HomeView() {
  const { locale, dir, dict, localizedHref } = useLocale();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);
  const latestArticles = blogArticlesData.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      {/* 1. Cinematic Hero Section */}
      <HeroSection />

      {/* 2. Selected Projects — Full-Width Editorial Case Study Showcase */}
      <section id="featured-work" className="relative py-20 sm:py-28">
        <div
          className="pointer-events-none absolute top-1/4 -start-40 h-96 w-96 rounded-full bg-[#087CFF]/12 blur-[140px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            indexNumber="01"
            badge={dict.homeSections.selectedProjectsBadge}
            title={dict.homeSections.selectedProjectsTitle}
            subtitle={dict.homeSections.selectedProjectsSubtitle}
            action={
              <Link
                href={localizedHref("/projects")}
                className="btn-metallic inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold"
              >
                <span>{dict.homeSections.viewAllProjects}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#16D9FF]" />
              </Link>
            }
          />

          <div className="mt-14 space-y-12">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Published Mobile Applications — Flagship Launch Showcase */}
      <section className="relative border-y border-subtle-token bg-[var(--bg-secondary)]/45 py-20 sm:py-28">
        <div
          className="pointer-events-none absolute top-1/3 -end-40 h-96 w-96 rounded-full bg-[#16D9FF]/10 blur-[140px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            indexNumber="02"
            badge={dict.homeSections.publishedAppsBadge}
            title={dict.homeSections.publishedAppsTitle}
            subtitle={dict.homeSections.publishedAppsSubtitle}
            action={
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.googlePlayDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
                >
                  <span>{dict.homeSections.visitGooglePlay}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={localizedHref("/applications")}
                  className="btn-metallic inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
                >
                  <span>{dict.homeSections.viewAllApps}</span>
                  <ArrowIcon className="h-3.5 w-3.5 text-[#16D9FF]" />
                </Link>
              </div>
            }
          />

          <div className="mt-14 space-y-10">
            {publishedApplicationsData.map((app) => (
              <ApplicationCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Immersive Technical Expertise Matrix */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            indexNumber="03"
            badge={dict.homeSections.expertiseBadge}
            title={dict.homeSections.expertiseTitle}
            subtitle={dict.homeSections.expertiseSubtitle}
            action={
              <Link
                href={localizedHref("/skills")}
                className="btn-metallic inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold"
              >
                <span>{dict.homeSections.viewFullSkills}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#16D9FF]" />
              </Link>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroupsData.map((group, idx) => (
              <motion.div
                key={group.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.55 }}
                className="group surface-card flex flex-col justify-between rounded-[1.75rem] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="editorial-number ltr-inline text-4xl font-black">
                      0{idx + 1}
                    </span>
                    <Cpu className="h-4 w-4 text-muted-token transition-colors group-hover:text-[#16D9FF]" />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-primary-token">
                    {group.title[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-secondary-token">
                    {group.description[locale]}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-subtle-token pt-5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="ltr-inline inline-flex items-center gap-1.5 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/12 px-3 py-1 font-mono text-xs font-bold text-[#16D9FF]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16D9FF]" />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Editorial Storytelling About Section */}
      <section className="relative border-y border-subtle-token bg-[var(--bg-secondary)]/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card relative overflow-hidden rounded-[2.25rem] p-8 sm:p-12 lg:p-14">
            {/* 3D Sculpture Ambient Backdrop */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/hero-3d-sculpture.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -end-24 h-96 w-96 object-cover opacity-20 mix-blend-screen"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {dict.homeSections.aboutPreviewBadge}
                </span>

                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-primary-token sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                  {dict.homeSections.aboutPreviewTitle}
                </h2>

                <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
                  {dict.homeSections.aboutPreviewParagraph1}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-secondary-token sm:text-base">
                  {dict.homeSections.aboutPreviewParagraph2}
                </p>

                <div className="mt-8">
                  <Link
                    href={localizedHref("/about")}
                    className="btn-electric inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold"
                  >
                    <span>{dict.homeSections.readMoreAbout}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#DCE3EC]/15 bg-[#050914]/90 p-6 sm:p-8 backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#16D9FF]">
                      {dict.aboutPage.verifiedDomainsTitle}
                    </h3>
                    <span className="ltr-inline font-mono text-xs font-bold text-[#DCE3EC]">
                      10+ YRS
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-xs sm:text-sm text-secondary-token">
                    {dict.aboutPage.verifiedDomains.slice(0, 6).map((domain, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
                        <span>{domain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Blog Articles — Editorial Journal */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            indexNumber="04"
            badge={dict.homeSections.latestBlogBadge}
            title={dict.homeSections.latestBlogTitle}
            subtitle={dict.homeSections.latestBlogSubtitle}
            action={
              <Link
                href={localizedHref("/blog")}
                className="btn-metallic inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold"
              >
                <span>{dict.homeSections.viewAllArticles}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#16D9FF]" />
              </Link>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
