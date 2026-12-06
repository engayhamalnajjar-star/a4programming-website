"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/i18n/LocaleContext";
import { siteConfig } from "@/data/site";

export function BrandLogo({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "default" | "large";
}) {
  const { localizedHref, locale } = useLocale();

  const subtitleMap = {
    ar: "استوديو هندسة البرمجيات",
    en: "Software Engineering Studio",
    tr: "Yazılım Mühendisliği Stüdyosu",
  };

  const boxDims = size === "large" ? "h-14 w-14" : "h-9 w-9 sm:h-11 sm:w-11";

  return (
    <Link
      href={localizedHref("/")}
      className={`group inline-flex min-w-0 items-center gap-2 sm:gap-3.5 focus:outline-none ${className}`}
      aria-label="A4Programming Home"
    >
      <div
        className={`relative flex ${boxDims} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DCE3EC]/20 bg-[#050914] p-1 shadow-[0_0_24px_-4px_rgba(8,124,255,0.45)] transition-all duration-300 group-hover:border-[#16D9FF]/60 group-hover:shadow-[0_0_30px_-2px_rgba(22,217,255,0.65)]`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#087CFF]/20 via-transparent to-[#16D9FF]/25 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.assetsGuide.logoPath}
          alt="A4Programming Monogram"
          className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-1">
          <span
            className={`ltr-inline truncate font-mono font-extrabold tracking-tight text-primary-token ${
              size === "large" ? "text-lg" : "text-sm sm:text-lg"
            }`}
          >
            A4<span className="text-gradient-electric">Programming</span>
          </span>
        </div>
        <span
          className={`truncate text-[11px] font-medium tracking-wide text-secondary-token/80 ${
            size === "large" ? "block" : "hidden sm:block"
          }`}
        >
          {subtitleMap[locale]}
        </span>
      </div>
    </Link>
  );
}
