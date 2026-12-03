import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomeView } from "@/components/home/HomeView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "home",
  path: "",
});

export default function RootHomePage() {
  return (
    <SiteShell initialLocale="ar">
      <HomeView />
    </SiteShell>
  );
}
