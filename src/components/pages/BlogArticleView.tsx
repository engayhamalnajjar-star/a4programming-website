"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  FileEdit,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { BlogArticle } from "@/types";
import { blogArticlesData, blogCategories } from "@/data/blog";
import { useLocale } from "@/i18n/LocaleContext";
import { BlogCard } from "@/components/blog/BlogCard";

export function BlogArticleView({ article }: { article: BlogArticle }) {
  const { locale, dir, dict, localizedHref } = useLocale();
  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;
  const categoryLabel =
    blogCategories[article.category]?.[locale] ?? article.category;

  const relatedArticles = blogArticlesData.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  const coverImage =
    article.category === "flutter"
      ? "/assets/projects/abstract-mobile-art.jpg"
      : "/assets/projects/abstract-systems-art.jpg";

  return (
    <div className="relative overflow-hidden py-14 sm:py-22">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#087CFF]/15 blur-[130px]"
        aria-hidden="true"
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href={localizedHref("/blog")}
          className="inline-flex items-center gap-2 rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-4 py-2 text-xs font-bold text-[#16D9FF] transition-colors hover:border-[#16D9FF]/50"
        >
          <BackArrow className="h-4 w-4" />
          <span>{dict.blogPage.backToBlog}</span>
        </Link>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8 border-b border-subtle-token pb-10"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-[#16D9FF]/35 bg-[#087CFF]/15 px-3.5 py-1 text-xs font-bold text-[#16D9FF]">
              {categoryLabel}
            </span>

            {article.isSampleContent && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-muted-token">
                <FileEdit className="h-3.5 w-3.5 text-[#16D9FF]" />
                {dict.blogPage.sampleBadge}
              </span>
            )}
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-primary-token sm:text-5xl lg:leading-[1.15]">
            {article.title[locale]}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-xl">
            {article.excerpt[locale]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs text-muted-token">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#16D9FF]" />
              <span>{dict.blogPage.publishedOn}:</span>
              <time
                dateTime={article.publishedAt}
                className="ltr-inline font-mono font-bold text-primary-token"
              >
                {article.publishedAt}
              </time>
            </span>

            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#16D9FF]" />
              <span className="font-bold text-primary-token">
                {article.readingTimeMinutes} {dict.blogPage.readingTimeSuffix}
              </span>
            </span>
          </div>

          {/* Cinematic Article Visual Banner */}
          <div className="relative mt-8 h-64 w-full overflow-hidden rounded-3xl border border-[#DCE3EC]/15 bg-[#050914] sm:h-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover opacity-65"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </motion.header>

        {/* Article Body Sections */}
        <div className="mt-12 space-y-12">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              <h2 className="text-2xl font-extrabold tracking-tight text-primary-token sm:text-3xl">
                {section.heading[locale]}
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-secondary-token sm:text-lg">
                {section.paragraphs[locale].map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Code Snippet (Always LTR for code clarity) */}
              {section.codeSnippet && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-[#16D9FF]/25 bg-[#050914] text-slate-100 shadow-[0_20px_50px_-15px_rgba(2,5,12,0.9)]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#0A1222] px-5 py-3 text-xs">
                    <span className="font-medium text-[#DCE3EC]">
                      {section.codeSnippet.caption[locale]}
                    </span>
                    <span className="ltr-inline inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#16D9FF]">
                      <Terminal className="h-3.5 w-3.5" />
                      {section.codeSnippet.language}
                    </span>
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:p-6 sm:text-sm"
                  >
                    <code>{section.codeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* Key Takeaways */}
              {section.keyTakeaways && (
                <div className="surface-card mt-6 rounded-2xl p-6 sm:p-7">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#16D9FF]">
                    {dict.blogPage.keyTakeawaysTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-secondary-token sm:text-base">
                    {section.keyTakeaways[locale].map((point, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#16D9FF]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2 border-t border-subtle-token pt-8">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="ltr-inline rounded-full border border-subtle-token bg-[var(--bg-secondary)] px-3.5 py-1.5 font-mono text-xs font-semibold text-secondary-token"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-subtle-token pt-14">
            <h2 className="text-2xl font-extrabold text-primary-token sm:text-3xl">
              {dict.blogPage.relatedArticlesTitle}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedArticles.map((rel) => (
                <BlogCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
