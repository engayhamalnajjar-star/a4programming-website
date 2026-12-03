import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutView } from "@/components/pages/AboutView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "about",
  path: "/about",
});

export default function RootAboutPage() {
  return (
    <SiteShell initialLocale="ar">
      <AboutView />
    </SiteShell>
  );
}
