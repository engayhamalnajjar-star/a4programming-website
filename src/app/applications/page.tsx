import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ApplicationsView } from "@/components/pages/ApplicationsView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "applications",
  path: "/applications",
});

export default function RootApplicationsPage() {
  return (
    <SiteShell initialLocale="ar">
      <ApplicationsView />
    </SiteShell>
  );
}
