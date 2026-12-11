import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = createPageMetadata({
  locale: "ar",
  pageKey: "home",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.brandName,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}${siteConfig.assetsGuide.logoPath}`,
        email: siteConfig.contact.emailPlaceholder,
        telephone: siteConfig.contact.phone,
        founder: {
          "@type": "Person",
          name: "Ayham Alnajjar",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            email: siteConfig.contact.emailPlaceholder,
            contactType: "customer service",
            availableLanguage: ["Arabic", "English", "Turkish"],
          },
        ],
        sameAs: [
          siteConfig.contact.linkedinUrlPlaceholder,
          siteConfig.contact.instagramUrl,
          siteConfig.googlePlayDeveloperUrl,
          "https://qrstudio.a4programming.com",
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        name: siteConfig.brandName,
        url: siteConfig.siteUrl,
        inLanguage: ["ar", "en", "tr"],
      },
    ],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="dark"
      className={`${ibmArabic.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
