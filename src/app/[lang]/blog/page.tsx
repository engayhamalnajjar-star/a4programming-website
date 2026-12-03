import React from "react";
import type { Metadata } from "next";
import { isValidLocale } from "@/i18n/dictionaries";
import { createPageMetadata } from "@/lib/seo";
import { BlogListView } from "@/components/pages/BlogListView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "ar";
  return createPageMetadata({ locale, pageKey: "blog", path: "/blog" });
}

export default function LocalizedBlogPage() {
  return <BlogListView />;
}
