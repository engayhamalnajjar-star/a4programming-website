"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Locale } from "@/types";
import { Dictionary, getDictionary, isValidLocale } from "./dictionaries";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  dict: Dictionary;
  setLocale: (newLocale: Locale) => void;
  localizedHref: (path: string) => string;
}

const STORAGE_KEY = "a4programming_locale";

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

function extractLocaleFromPathname(pathname: string | null): Locale | null {
  if (!pathname) return null;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    return segments[0];
  }
  return null;
}

function stripLocaleFromPathname(pathname: string | null): string {
  if (!pathname) return "/";
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname;
}

export function LocaleProvider({
  initialLocale = "ar",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const urlLocale = extractLocaleFromPathname(pathname);

  const [fallbackLocale, setFallbackLocale] = useState<Locale>(initialLocale);

  // Derive active locale directly without cascading effect renders
  const locale: Locale = urlLocale ?? fallbackLocale;
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";

  // Synchronize <html lang="..." dir="..."> and persist in localStorage
  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.lang = locale;
    htmlEl.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [locale, dir]);

  const setLocale = useCallback(
    (newLocale: Locale) => {
      setFallbackLocale(newLocale);
      try {
        window.localStorage.setItem(STORAGE_KEY, newLocale);
      } catch {
        // Ignore storage errors
      }
      const cleanPath = stripLocaleFromPathname(pathname);
      const targetPath = cleanPath === "/" ? `/${newLocale}` : `/${newLocale}${cleanPath}`;
      router.push(targetPath);
    },
    [pathname, router]
  );

  const localizedHref = useCallback(
    (path: string) => {
      const normalized = path.startsWith("/") ? path : `/${path}`;
      if (normalized === "/") {
        return `/${locale}`;
      }
      return `/${locale}${normalized}`;
    },
    [locale]
  );

  const dict = getDictionary(locale);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir,
        dict,
        setLocale,
        localizedHref,
      }}
    >
      <div dir={dir} lang={locale} className="min-h-screen flex flex-col">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
