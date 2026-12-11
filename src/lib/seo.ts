import type { Metadata } from "next";
import { Locale } from "@/types";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";

const ogLocaleMap: Record<Locale, string> = {
  ar: "ar_AR",
  en: "en_US",
  tr: "tr_TR",
};

export function createPageMetadata({
  locale,
  pageKey,
  path = "",
  customTitle,
  customDescription,
}: {
  locale: Locale;
  pageKey?:
    | "home"
    | "about"
    | "projects"
    | "applications"
    | "skills"
    | "blog"
    | "contact";
  path?: string;
  customTitle?: string;
  customDescription?: string;
}): Metadata {
  const dict = getDictionary(locale);

  const titleByKey = {
    home: dict.meta.homeTitle,
    about: dict.meta.aboutTitle,
    projects: dict.meta.projectsTitle,
    applications: dict.meta.applicationsTitle,
    skills: dict.meta.skillsTitle,
    blog: dict.meta.blogTitle,
    contact: dict.meta.contactTitle,
  };

  const title = customTitle ?? (pageKey ? titleByKey[pageKey] : dict.meta.siteTitle);
  const description = customDescription ?? dict.meta.siteDescription;

  const cleanPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  const canonicalUrl = `${siteConfig.siteUrl}/${locale}${cleanPath}`;

  const ogImageUrl = `${siteConfig.siteUrl}/assets/brand/hero-3d-sculpture.jpg`;

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.siteUrl),
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: `${siteConfig.siteUrl}/ar${cleanPath}`,
        en: `${siteConfig.siteUrl}/en${cleanPath}`,
        tr: `${siteConfig.siteUrl}/tr${cleanPath}`,
        "x-default": `${siteConfig.siteUrl}/ar${cleanPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      locale: ogLocaleMap[locale],
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: siteConfig.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
