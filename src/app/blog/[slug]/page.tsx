import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";
import { blogArticlesData } from "@/data/blog";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogArticleView } from "@/components/pages/BlogArticleView";

export function generateStaticParams() {
  return blogArticlesData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    return createPageMetadata({ locale: "ar", pageKey: "blog", path: "/blog" });
  }

  return createPageMetadata({
    locale: "ar",
    path: `/blog/${article.slug}`,
    customTitle: `${article.title.ar} | A4Programming`,
    customDescription: article.excerpt.ar,
  });
}

export default async function RootBlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteShell initialLocale="ar">
      <BlogArticleView article={article} />
    </SiteShell>
  );
}
