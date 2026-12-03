import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectsView } from "@/components/pages/ProjectsView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "projects",
  path: "/projects",
});

export default function RootProjectsPage() {
  return (
    <SiteShell initialLocale="ar">
      <ProjectsView />
    </SiteShell>
  );
}
