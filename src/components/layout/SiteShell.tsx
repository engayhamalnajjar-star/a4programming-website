"use client";

import React from "react";
import { Locale } from "@/types";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";

export function SiteShell({
  initialLocale = "ar",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleProvider initialLocale={initialLocale}>
      <Navbar />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </LocaleProvider>
  );
}
