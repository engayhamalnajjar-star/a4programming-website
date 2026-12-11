"use client";

import React from "react";
import Link from "next/link";
import {
  ExternalLink,
  Code2,
  Layers,
  Database,
  Smartphone,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/data/site";

export function Footer() {
  const { locale, dict, localizedHref } = useLocale();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: dict.nav.home, path: "/" },
    { label: dict.nav.projects, path: "/projects" },
    { label: dict.nav.applications, path: "/applications" },
    { label: dict.nav.about, path: "/about" },
    { label: dict.nav.skills, path: "/skills" },
    { label: dict.nav.blog, path: "/blog" },
    { label: dict.nav.contact, path: "/contact" },
  ];

  const specialties = [
    { icon: Code2, label: "C# & ASP.NET Core" },
    { icon: Layers, label: "Web Development & Next.js" },
    { icon: Database, label: "SQL Server Relational Systems" },
    { icon: Smartphone, label: "Flutter, Dart & Firebase" },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-subtle-token bg-[var(--bg-secondary)]/85">
      {/* Ambient top edge cyan/blue light line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#16D9FF]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-[#087CFF]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity (5 cols) */}
          <div className="space-y-5 lg:col-span-5">
            <BrandLogo size="large" />
            <p className="ltr-inline block font-mono text-sm font-bold uppercase tracking-[0.15em] text-[#DCE3EC] sm:text-base">
              FOUNDED & LED BY AYHAM ALNAJJAR
            </p>
            <p className="max-w-md text-sm leading-relaxed text-secondary-token sm:text-base">
              {dict.footer.description}
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#16D9FF]/25 bg-[#087CFF]/10 px-4 py-1.5 text-xs font-medium text-[#16D9FF]">
              <span className="h-2 w-2 rounded-full bg-[#16D9FF] shadow-[0_0_8px_#16D9FF]" />
              <span>{siteConfig.contact.locationLabel[locale]}</span>
            </div>
          </div>

          {/* Column 2: Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold tracking-widest uppercase text-[#DCE3EC]">
              {dict.footer.navigationTitle}
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    href={localizedHref(item.path)}
                    className="inline-flex items-center gap-1.5 text-secondary-token transition-colors hover:text-[#16D9FF]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Specialties (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold tracking-widest uppercase text-[#DCE3EC]">
              {dict.footer.specialtiesTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {specialties.map((spec) => {
                const Icon = spec.icon;
                return (
                  <li
                    key={spec.label}
                    className="flex items-center gap-2.5 text-secondary-token"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#16D9FF]" />
                    <span className="ltr-inline font-mono text-xs">{spec.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Official Links (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-bold tracking-widest uppercase text-[#DCE3EC]">
              {dict.footer.officialLinksTitle}
            </h3>
            <div className="mt-5 flex w-full flex-col gap-2.5 text-sm">
              {/* Google Play Primary Card */}
              <a
                href={siteConfig.googlePlayDeveloperUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#16D9FF]/35 bg-gradient-to-r from-[#087CFF]/20 to-[#16D9FF]/10 px-4 py-3 text-xs font-bold text-[#16D9FF] shadow-[0_0_24px_-6px_rgba(8,124,255,0.45)] transition-all hover:border-[#16D9FF]/65 hover:bg-[#087CFF]/25"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Smartphone className="h-4 w-4 shrink-0 text-[#16D9FF]" />
                  <span className="truncate">Google Play — Syrian Star</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Official LinkedIn Card */}
              {siteConfig.contact.isLinkedinConfigured && (
                <a
                  href={siteConfig.contact.linkedinUrlPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-subtle-token bg-[var(--bg-primary)]/70 px-3.5 py-2.5 font-mono text-xs font-semibold text-secondary-token transition-all hover:border-[#16D9FF]/45 hover:text-[#16D9FF]"
                >
                  <span className="flex items-center gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#087CFF] group-hover:text-[#16D9FF]"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {/* Official Instagram Card */}
              {siteConfig.contact.isInstagramConfigured && siteConfig.contact.instagramUrl && (
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-subtle-token bg-[var(--bg-primary)]/70 px-3.5 py-2.5 font-mono text-xs font-semibold text-secondary-token transition-all hover:border-[#16D9FF]/45 hover:text-[#16D9FF]"
                >
                  <span className="flex items-center gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#087CFF] group-hover:text-[#16D9FF]"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {/* Official Phone Card */}
              {siteConfig.contact.isPhoneConfigured && siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  dir="ltr"
                  className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-subtle-token bg-[var(--bg-primary)]/70 px-3.5 py-2.5 font-mono text-xs text-secondary-token transition-all hover:border-[#16D9FF]/45 hover:text-[#16D9FF]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#087CFF] group-hover:text-[#16D9FF]" />
                    <span className="truncate">{siteConfig.contact.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {/* Official Email Card */}
              {siteConfig.contact.isEmailConfigured && (
                <a
                  href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                  dir="ltr"
                  className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-subtle-token bg-[var(--bg-primary)]/70 px-3.5 py-2.5 font-mono text-xs text-secondary-token transition-all hover:border-[#16D9FF]/45 hover:text-[#16D9FF]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#087CFF] group-hover:text-[#16D9FF]" />
                    <span className="truncate">{siteConfig.contact.emailPlaceholder}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Cinematic Giant Monogram Watermark */}
        <div
          className="pointer-events-none mt-12 overflow-hidden border-t border-subtle-token pt-8 select-none"
          aria-hidden="true"
        >
          <p className="ltr-inline text-center font-mono text-2xl font-black tracking-[0.2em] text-primary-token/[0.04] sm:text-6xl sm:tracking-[0.22em] lg:text-8xl">
            A4PROGRAMMING
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 flex items-center justify-center text-center text-xs text-muted-token">
          <p>
            © {currentYear}{" "}
            <span className="ltr-inline font-mono font-bold text-primary-token">
              {siteConfig.brandName}
            </span>
            . {dict.footer.rightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
