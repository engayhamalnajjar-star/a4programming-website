import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogListView } from "@/components/pages/BlogListView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "blog",
  path: "/blog",
});

export default function RootBlogPage() {
  return (
    <SiteShell initialLocale="ar">
      <BlogListView />
    </SiteShell>
  );
}
