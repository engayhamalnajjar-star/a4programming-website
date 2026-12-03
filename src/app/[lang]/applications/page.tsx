import React from "react";
import type { Metadata } from "next";
import { isValidLocale } from "@/i18n/dictionaries";
import { createPageMetadata } from "@/lib/seo";
import { ApplicationsView } from "@/components/pages/ApplicationsView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "ar";
  return createPageMetadata({
    locale,
    pageKey: "applications",
    path: "/applications",
  });
}

export default function LocalizedApplicationsPage() {
  return <ApplicationsView />;
}
