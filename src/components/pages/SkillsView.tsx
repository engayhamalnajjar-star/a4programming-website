"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  CheckCircle2,
  Layers,
  Code2,
  Database,
  Smartphone,
  GitBranch,
  Terminal,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { skillGroupsData } from "@/data/skills";
import { SkillCategoryKey } from "@/types";

const groupIconMap: Record<SkillCategoryKey, React.ComponentType<{ className?: string }>> = {
  programming: Terminal,
  frameworks: Smartphone,
  backend: Database,
  architecture: GitBranch,
};

export function SkillsView() {
  const { locale, dict } = useLocale();
  const [activeSkill, setActiveSkill] = useState<string | null>("C#");

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Ambient Stage Lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#087CFF]/14 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
            <Cpu className="h-3.5 w-3.5" />
            {dict.skillsPage.badge}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.skillsPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
            {dict.skillsPage.subtitle}
          </p>
        </motion.div>

        {/* Interactive Architectural Connection Graph Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="surface-card relative mt-12 overflow-hidden rounded-[2rem] p-6 sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-subtle-token pb-5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#16D9FF]" />
              <span className="ltr-inline font-mono text-xs font-bold tracking-widest uppercase text-[#DCE3EC]">
                SYSTEM TOPOLOGY // INTERACTIVE TECH MATRIX
              </span>
            </div>
            <span className="ltr-inline font-mono text-xs text-[#16D9FF]">
              ACTIVE FOCUS: {activeSkill ?? "ALL NODES"}
            </span>
          </div>

          {/* Animated SVG Connection Lines & Interactive Skill Nodes */}
          <div className="relative mt-6">
            <svg
              viewBox="0 0 1000 120"
              className="pointer-events-none hidden h-20 w-full opacity-60 lg:block"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="skill-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#087CFF" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#16D9FF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#087CFF" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M 80 60 C 260 10, 380 110, 500 60 C 620 10, 740 110, 920 60"
                fill="none"
                stroke="url(#skill-line-grad)"
                strokeWidth="2"
                strokeDasharray="8 6"
              />
              <circle cx="140" cy="42" r="4" fill="#16D9FF" />
              <circle cx="380" cy="82" r="4" fill="#087CFF" />
              <circle cx="620" cy="38" r="4" fill="#16D9FF" />
              <circle cx="860" cy="75" r="4" fill="#087CFF" />
            </svg>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {skillGroupsData.flatMap((g) => g.skills).map((s) => {
                const isSelected = activeSkill === s.name;
                return (
                  <button
                    key={s.name}
                    type="button"
                    onMouseEnter={() => setActiveSkill(s.name)}
                    onClick={() => setActiveSkill(s.name)}
                    className={`ltr-inline rounded-full px-4 py-2 font-mono text-xs font-bold transition-all ${
                      isSelected
                        ? "btn-electric scale-105 text-white"
                        : "border border-subtle-token bg-[var(--bg-secondary)] text-secondary-token hover:border-[#16D9FF]/40 hover:text-primary-token"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Structured Skill Categories */}
        <div className="mt-14 space-y-14">
          {skillGroupsData.map((group, gIdx) => {
            const GroupIcon = groupIconMap[group.key] ?? Code2;
            return (
              <motion.section
                key={group.key}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] border border-subtle-token bg-[var(--bg-secondary)]/55 p-6 sm:p-9"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-subtle-token pb-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#16D9FF]/35 bg-[#087CFF]/15 text-[#16D9FF]">
                      <GroupIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="ltr-inline font-mono text-xs font-bold tracking-widest text-[#16D9FF]">
                        {`LAYER 0${gIdx + 1} // ${group.key.toUpperCase()}`}
                      </span>
                      <h2 className="mt-1 text-2xl font-extrabold text-primary-token sm:text-3xl">
                        {group.title[locale]}
                      </h2>
                      <p className="mt-1 text-sm text-secondary-token">
                        {group.description[locale]}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {group.skills.map((skill) => {
                    const isHighlighted = activeSkill === skill.name;
                    return (
                      <div
                        key={skill.name}
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        className={`surface-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 ${
                          isHighlighted
                            ? "border-[#16D9FF]/60 shadow-[0_0_40px_-10px_rgba(22,217,255,0.35)]"
                            : ""
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#16D9FF] shadow-[0_0_10px_#16D9FF]" />
                              <h3 className="ltr-inline font-mono text-xl font-extrabold text-primary-token">
                                {skill.name}
                              </h3>
                            </div>
                            <span className="ltr-inline rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#16D9FF]">
                              {skill.primaryEcosystem}
                            </span>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-secondary-token">
                            {skill.roleDescription[locale]}
                          </p>

                          <div className="mt-5 border-t border-subtle-token pt-4">
                            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#DCE3EC]">
                              {dict.skillsPage.productionUseCasesLabel}
                            </h4>
                            <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-secondary-token">
                              {skill.productionUseCases[locale].map((useCase, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
                                  <span>{useCase}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* Engineering Workflow Section */}
        <section className="mt-20">
          <div className="flex items-center gap-3">
            <Layers className="h-6 w-6 text-[#16D9FF]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-primary-token sm:text-3xl">
              {dict.skillsPage.methodologyTitle}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.skillsPage.methodologyItems.map((item) => (
              <div key={item.step} className="surface-card rounded-2xl p-6 sm:p-7">
                <span className="editorial-number ltr-inline text-4xl font-black">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-primary-token">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-secondary-token sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
