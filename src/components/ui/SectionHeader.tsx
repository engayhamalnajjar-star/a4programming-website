"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  indexNumber?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  action?: React.ReactNode;
}

export function SectionHeader({
  badge,
  indexNumber,
  title,
  subtitle,
  centered = false,
  action,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col gap-6 ${
        centered
          ? "mx-auto max-w-3xl items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className={centered ? "space-y-4" : "max-w-3xl space-y-4"}>
        <div
          className={`flex flex-wrap items-center gap-3 ${
            centered ? "justify-center" : ""
          }`}
        >
          {indexNumber && (
            <span className="ltr-inline font-mono text-xs font-bold tracking-widest text-[#16D9FF]">
              /{indexNumber}
            </span>
          )}
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#16D9FF] shadow-[0_0_20px_-6px_rgba(22,217,255,0.4)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16D9FF] shadow-[0_0_8px_#16D9FF]" />
              {badge}
            </span>
          )}
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-primary-token sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          {title}
        </h2>

        {subtitle && (
          <p className="max-w-2xl text-base leading-relaxed text-secondary-token sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
