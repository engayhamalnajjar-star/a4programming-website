import React from "react";
import { Locale } from "@/types";
import { isValidLocale } from "@/i18n/dictionaries";
import { SiteShell } from "@/components/layout/SiteShell";

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }, { lang: "tr" }];
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const resolvedLocale: Locale = isValidLocale(lang) ? lang : "ar";

  return <SiteShell initialLocale={resolvedLocale}>{children}</SiteShell>;
}
