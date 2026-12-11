"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FolderGit2, Info, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCategory } from "@/types";

export function ProjectsView() {
  const { dict } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | "published" | "development">("all");

  const categoryTabs: { key: "all" | ProjectCategory; label: string }[] = [
    { key: "all", label: dict.projectsPage.filterAll },
    { key: "web", label: dict.projectsPage.filterWeb },
    { key: "mobile", label: dict.projectsPage.filterMobile },
    { key: "business", label: dict.projectsPage.filterBusiness },
    { key: "desktop", label: dict.projectsPage.filterDesktop },
    { key: "experimental", label: dict.projectsPage.filterExperimental },
  ];

  const statusTabs: { key: "all" | "published" | "development"; label: string }[] = [
    { key: "all", label: dict.projectsPage.statusFilterAll },
    { key: "published", label: dict.projectsPage.statusFilterPublished },
    { key: "development", label: dict.projectsPage.statusFilterDevelopment },
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const categoryMatch =
        selectedCategory === "all" ||
        project.category === selectedCategory ||
        (selectedCategory === "desktop" &&
          (project.technologies.includes(".NET") || project.technologies.includes("C#")));

      const statusMatch =
        selectedStatus === "all" ||
        (selectedStatus === "published" && project.isPublishedApp) ||
        (selectedStatus === "development" && !project.isPublishedApp);

      return categoryMatch && statusMatch;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Ambient Stage Lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-[#087CFF]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
            <FolderGit2 className="h-3.5 w-3.5" />
            {dict.projectsPage.badge}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.projectsPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
            {dict.projectsPage.subtitle}
          </p>
        </motion.div>

        {/* Transparency Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 text-xs leading-relaxed text-secondary-token backdrop-blur-md sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
          <p>{dict.projectsPage.transparencyNotice}</p>
        </div>

        {/* Interactive Filter Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-subtle-token pb-7 lg:flex-row lg:items-center">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                    active
                      ? "btn-electric text-white"
                      : "border border-subtle-token bg-[var(--bg-secondary)] text-secondary-token hover:border-[#16D9FF]/40 hover:text-primary-token"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Published vs System Status Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Sparkles className="hidden h-4 w-4 text-[#16D9FF] sm:inline-block" />
            {statusTabs.map((tab) => {
              const active = selectedStatus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedStatus(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "border border-[#16D9FF]/50 bg-[#16D9FF]/15 text-[#16D9FF]"
                      : "border border-subtle-token bg-[var(--bg-elevated)] text-muted-token hover:text-primary-token"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Editorial Case Study Showcase List */}
        <div className="mt-12 space-y-12">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
