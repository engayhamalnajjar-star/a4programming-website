import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "contact",
  path: "/contact",
});

export default function RootContactPage() {
  return (
    <SiteShell initialLocale="ar">
      <ContactView />
    </SiteShell>
  );
}
