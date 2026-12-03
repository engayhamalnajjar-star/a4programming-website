"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookOpen, Info } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { blogArticlesData, blogCategories } from "@/data/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCategoryKey } from "@/types";

export function BlogListView() {
  const { locale, dict } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<"all" | BlogCategoryKey>("all");

  const categoryKeys: BlogCategoryKey[] = [
    "flutter",
    "dotnet",
    "sql-server",
    "architecture",
    "ai-tools",
    "programming-tips",
  ];

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "all") return blogArticlesData;
    return blogArticlesData.filter(
      (article) =>
        article.category === selectedCategory ||
        (selectedCategory === "architecture" &&
          article.tags.some((t) => t.toLowerCase().includes("architecture"))) ||
        (selectedCategory === "programming-tips" &&
          article.tags.some(
            (t) => t.toLowerCase().includes("tips") || t.toLowerCase().includes("clean")
          ))
    );
  }, [selectedCategory]);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-[#087CFF]/14 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#16D9FF]">
            <BookOpen className="h-3.5 w-3.5" />
            {dict.blogPage.badge}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-token sm:text-6xl lg:leading-[1.12]">
            {dict.blogPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary-token sm:text-lg">
            {dict.blogPage.subtitle}
          </p>
        </motion.div>

        {/* Editable Sample Content Notice */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-subtle-token bg-[var(--bg-secondary)]/80 p-4 text-xs leading-relaxed text-secondary-token sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16D9FF]" />
          <p>{dict.blogPage.sampleContentBanner}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-subtle-token pb-7">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
              selectedCategory === "all"
                ? "btn-electric text-white"
                : "border border-subtle-token bg-[var(--bg-secondary)] text-secondary-token hover:border-[#16D9FF]/40 hover:text-primary-token"
            }`}
          >
            {dict.blogPage.allCategories}
          </button>

          {categoryKeys.map((catKey) => {
            const active = selectedCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => setSelectedCategory(catKey)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? "btn-electric text-white"
                    : "border border-subtle-token bg-[var(--bg-secondary)] text-secondary-token hover:border-[#16D9FF]/40 hover:text-primary-token"
                }`}
              >
                {blogCategories[catKey][locale]}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Article */}
        {featuredArticle && (
          <div className="mt-12">
            <BlogCard article={featuredArticle} featured />
          </div>
        )}

        {/* Remaining Articles Grid */}
        {remainingArticles.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {remainingArticles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
