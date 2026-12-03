import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { SkillsView } from "@/components/pages/SkillsView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "skills",
  path: "/skills",
});

export default function RootSkillsPage() {
  return (
    <SiteShell initialLocale="ar">
      <SkillsView />
    </SiteShell>
  );
}
