import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/dictionaries";
import { createPageMetadata } from "@/lib/seo";
import { blogArticlesData } from "@/data/blog";
import { siteConfig } from "@/data/site";
import { BlogArticleView } from "@/components/pages/BlogArticleView";
import { Locale } from "@/types";

export function generateStaticParams() {
  const locales: Locale[] = ["ar", "en", "tr"];
  const params: { lang: string; slug: string }[] = [];

  for (const lang of locales) {
    for (const article of blogArticlesData) {
      params.push({ lang, slug: article.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "ar";
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    return createPageMetadata({ locale, pageKey: "blog", path: "/blog" });
  }

  return createPageMetadata({
    locale,
    path: `/blog/${article.slug}`,
    customTitle: `${article.title[locale]} | A4Programming`,
    customDescription: article.excerpt[locale],
    customKeywords: article.seoKeywords[locale],
  });
}

export default async function LocalizedBlogArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "ar";
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    inLanguage: locale,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: "Ayham Alnajjar",
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/${locale}/blog/${article.slug}`,
    keywords: article.seoKeywords[locale].join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogArticleView article={article} />
    </>
  );
}
