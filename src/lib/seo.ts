import type { Metadata } from "next";
import { Locale } from "@/types";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";

const ogLocaleMap: Record<Locale, string> = {
  ar: "ar_AR",
  en: "en_US",
  tr: "tr_TR",
};

const defaultKeywords: Record<Locale, string[]> = {
  ar: [
    "A4Programming",
    "هندسة البرمجيات",
    "تطوير مواقع الويب",
    "تطوير تطبيقات الموبايل",
    "تطوير تطبيقات Flutter",
    "برمجة C# و .NET",
    "ASP.NET Core",
    "SQL Server",
    "Next.js",
    "QRStudio",
    "أيهم النجار",
    "شركة برمجة",
  ],
  en: [
    "A4Programming",
    "Software Engineering",
    "Web Development",
    "Mobile App Development",
    "Flutter Developer",
    "ASP.NET Core",
    "C# .NET Developer",
    "SQL Server",
    "Next.js",
    "QRStudio",
    "Ayham Alnajjar",
  ],
  tr: [
    "A4Programming",
    "Yazılım Mühendisliği",
    "Web Geliştirme",
    "Mobil Uygulama Geliştirme",
    "Flutter",
    "ASP.NET Core",
    "C# .NET",
    "SQL Server",
    "Next.js",
    "QRStudio",
  ],
};

export function createPageMetadata({
  locale,
  pageKey,
  path = "",
  customTitle,
  customDescription,
  customKeywords,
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
  customKeywords?: string[];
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
    keywords: customKeywords ?? defaultKeywords[locale],
    authors: [{ name: "Ayham Alnajjar", url: siteConfig.siteUrl }],
    creator: siteConfig.brandName,
    publisher: siteConfig.brandName,
    metadataBase: new URL(siteConfig.siteUrl),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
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
