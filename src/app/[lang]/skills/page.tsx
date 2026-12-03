import React from "react";
import type { Metadata } from "next";
import { isValidLocale } from "@/i18n/dictionaries";
import { createPageMetadata } from "@/lib/seo";
import { SkillsView } from "@/components/pages/SkillsView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "ar";
  return createPageMetadata({ locale, pageKey: "skills", path: "/skills" });
}

export default function LocalizedSkillsPage() {
  return <SkillsView />;
}
