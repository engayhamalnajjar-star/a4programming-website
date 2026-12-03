"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  FileEdit,
  Terminal,
  Database,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { BlogArticle } from "@/types";
import { blogCategories } from "@/data/blog";
import { useLocale } from "@/i18n/LocaleContext";

export function BlogCard({
  article,
  featured = false,
}: {
  article: BlogArticle;
  featured?: boolean;
}) {
  const { locale, dict, localizedHref } = useLocale();
  const categoryLabel =
    blogCategories[article.category]?.[locale] ?? article.category;

  const isMobileTopic = article.category === "flutter";
  const coverImage = isMobileTopic
    ? "/assets/projects/abstract-mobile-art.jpg"
    : "/assets/projects/abstract-systems-art.jpg";

  const TopicIcon =
    article.category === "flutter"
      ? Smartphone
      : article.category === "sql-server"
      ? Database
      : article.category === "ai-tools"
      ? Sparkles
      : Terminal;

  if (featured) {
    return (
      <article className="group surface-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Image-Led Editorial Cover (6 cols) */}
          <Link
            href={localizedHref(`/blog/${article.slug}`)}
            className="relative block min-h-[260px] overflow-hidden rounded-2xl border border-[#DCE3EC]/15 bg-[#050914] sm:min-h-[320px] lg:col-span-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/40 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-6 sm:min-h-[320px]">
              <div className="flex items-center justify-between">
                <span className="ltr-inline rounded-full border border-[#16D9FF]/40 bg-[#050914]/85 px-3.5 py-1 font-mono text-[11px] font-bold text-[#16D9FF] backdrop-blur-md">
                  FEATURED // EDITORIAL
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#050914]/80 text-[#16D9FF] backdrop-blur-md">
                  <TopicIcon className="h-5 w-5" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="ltr-inline rounded-md border border-white/15 bg-[#050914]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#DCE3EC] backdrop-blur-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>

          {/* Editorial Content (6 cols) */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-[#16D9FF]/35 bg-[#087CFF]/15 px-3.5 py-1 text-xs font-bold text-[#16D9FF]">
                  {categoryLabel}
                </span>

                {article.isSampleContent && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-muted-token">
                    <FileEdit className="h-3 w-3 text-[#16D9FF]" />
                    {dict.blogPage.sampleBadge}
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-primary-token transition-colors group-hover:text-[#16D9FF] sm:text-3xl lg:text-4xl">
                <Link href={localizedHref(`/blog/${article.slug}`)}>
                  {article.title[locale]}
                </Link>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-secondary-token sm:text-base">
                {article.excerpt[locale]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-subtle-token pt-5 text-xs text-muted-token">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#16D9FF]" />
                  <time dateTime={article.publishedAt} className="ltr-inline font-mono">
                    {article.publishedAt}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#16D9FF]" />
                  <span>
                    {article.readingTimeMinutes} {dict.blogPage.readingTimeSuffix}
                  </span>
                </span>
              </div>

              <Link
                href={localizedHref(`/blog/${article.slug}`)}
                className="btn-electric inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
              >
                <span>{dict.blogPage.readArticle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group surface-card flex flex-col justify-between overflow-hidden rounded-[1.75rem]">
      <div>
        {/* Image-Led Visual Header */}
        <Link
          href={localizedHref(`/blog/${article.slug}`)}
          className="relative block h-48 w-full overflow-hidden border-b border-subtle-token bg-[#050914]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-108"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/35 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-[#16D9FF]/35 bg-[#050914]/85 px-3 py-1 text-xs font-bold text-[#16D9FF] backdrop-blur-md">
                {categoryLabel}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#050914]/80 text-[#16D9FF] backdrop-blur-md">
                <TopicIcon className="h-4 w-4" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="ltr-inline rounded-md border border-white/10 bg-[#050914]/80 px-2 py-0.5 font-mono text-[10px] font-medium text-[#DCE3EC]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </Link>

        {/* Body */}
        <div className="p-6 sm:p-7">
          {article.isSampleContent && (
            <span className="mb-3 inline-flex items-center gap-1 rounded-md border border-subtle-token bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[10px] font-medium text-muted-token">
              <FileEdit className="h-3 w-3 text-[#16D9FF]" />
              {dict.blogPage.sampleBadge}
            </span>
          )}

          <h3 className="text-lg font-extrabold leading-snug tracking-tight text-primary-token transition-colors group-hover:text-[#16D9FF] sm:text-xl">
            <Link href={localizedHref(`/blog/${article.slug}`)}>
              {article.title[locale]}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-secondary-token">
            {article.excerpt[locale]}
          </p>
        </div>
      </div>

      <div className="border-t border-subtle-token px-6 py-4 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-token">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#16D9FF]" />
              <time dateTime={article.publishedAt} className="ltr-inline font-mono">
                {article.publishedAt}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#16D9FF]" />
              <span>
                {article.readingTimeMinutes} {dict.blogPage.readingTimeSuffix}
              </span>
            </span>
          </div>

          <Link
            href={localizedHref(`/blog/${article.slug}`)}
            className="inline-flex items-center gap-1 font-bold text-[#16D9FF] transition-colors hover:text-[#087CFF]"
          >
            <span>{dict.blogPage.readArticle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
