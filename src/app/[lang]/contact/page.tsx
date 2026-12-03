import React from "react";
import type { Metadata } from "next";
import { isValidLocale } from "@/i18n/dictionaries";
import { createPageMetadata } from "@/lib/seo";
import { ContactView } from "@/components/pages/ContactView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "ar";
  return createPageMetadata({ locale, pageKey: "contact", path: "/contact" });
}

export default function LocalizedContactPage() {
  return <ContactView />;
}
