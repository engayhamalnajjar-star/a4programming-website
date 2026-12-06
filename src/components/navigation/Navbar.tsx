"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Moon, Sun, Menu, X, ExternalLink, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/i18n/LocaleContext";
import { useTheme } from "@/components/layout/ThemeProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Locale } from "@/types";
import { siteConfig } from "@/data/site";

const LANGUAGES: { code: Locale; label: string; short: string }[] = [
  { code: "ar", label: "العربية", short: "AR" },
  { code: "en", label: "English", short: "EN" },
  { code: "tr", label: "Türkçe", short: "TR" },
];

export function Navbar() {
  const { locale, dict, setLocale, localizedHref } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { key: "home", label: dict.nav.home, path: "/" },
    { key: "projects", label: dict.nav.projects, path: "/projects" },
    { key: "applications", label: dict.nav.applications, path: "/applications" },
    { key: "about", label: dict.nav.about, path: "/about" },
    { key: "skills", label: dict.nav.skills, path: "/skills" },
    { key: "blog", label: dict.nav.blog, path: "/blog" },
    { key: "contact", label: dict.nav.contact, path: "/contact" },
  ];

  const isPathActive = (itemPath: string) => {
    if (!pathname) return false;
    const target = localizedHref(itemPath);
    if (itemPath === "/") {
      return pathname === "/" || pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return (
      pathname === target ||
      pathname.startsWith(`${target}/`) ||
      pathname === itemPath ||
      pathname.startsWith(`${itemPath}/`)
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-subtle-token bg-[var(--bg-primary)]/80 shadow-[0_12px_40px_-15px_rgba(2,5,12,0.85)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:h-22 sm:px-6 lg:px-8">
        {/* Brand */}
        <BrandLogo />

        {/* Desktop Navigation Pill */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex lg:items-center lg:gap-1 lg:rounded-full lg:border lg:border-subtle-token lg:bg-[var(--bg-secondary)]/75 lg:p-1.5 lg:backdrop-blur-md"
        >
          {navItems.map((item) => {
            const active = isPathActive(item.path);
            return (
              <Link
                key={item.key}
                href={localizedHref(item.path)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 ${
                  active
                    ? "text-[#F8FAFC]"
                    : "text-secondary-token hover:text-primary-token"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#087CFF] to-[#16D9FF]/80 shadow-[0_0_20px_-2px_rgba(8,124,255,0.65)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Controls: Language Switcher + Theme Switcher + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {/* Language Switcher Pill */}
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="inline-flex items-center rounded-full border border-subtle-token bg-[var(--bg-secondary)]/85 p-0.5 sm:p-1 backdrop-blur-md"
          >
            <Globe
              className="mx-1.5 hidden h-3.5 w-3.5 text-[#16D9FF] sm:inline-block"
              aria-hidden="true"
            />
            {LANGUAGES.map((lang) => {
              const isSelected = locale === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLocale(lang.code)}
                  title={lang.label}
                  aria-pressed={isSelected}
                  className={`relative rounded-full px-2 py-1 text-[10px] font-bold tracking-wider transition-all sm:px-2.5 sm:text-[11px] ${
                    isSelected
                      ? "bg-[#087CFF] text-white shadow-[0_0_14px_rgba(8,124,255,0.65)]"
                      : "text-secondary-token hover:text-primary-token"
                  }`}
                >
                  {lang.short}
                </button>
              );
            })}
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? dict.nav.themeToggleLight : dict.nav.themeToggleDark
            }
            title={
              theme === "dark" ? dict.nav.themeToggleLight : dict.nav.themeToggleDark
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle-token bg-[var(--bg-secondary)]/85 text-secondary-token backdrop-blur-md transition-all hover:border-[#16D9FF]/50 hover:text-primary-token hover:shadow-[0_0_18px_-4px_rgba(22,217,255,0.4)] sm:h-10 sm:w-10"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#16D9FF]" />
            ) : (
              <Moon className="h-4 w-4 text-[#087CFF]" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle-token bg-[var(--bg-secondary)]/85 text-secondary-token backdrop-blur-md sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-subtle-token bg-[var(--bg-primary)]/95 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col space-y-1.5 px-4 py-6 sm:px-6"
            >
              {navItems.map((item, idx) => {
                const active = isPathActive(item.path);
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={localizedHref(item.path)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                        active
                          ? "border border-[#16D9FF]/30 bg-gradient-to-r from-[#087CFF]/20 to-[#16D9FF]/10 text-[#16D9FF]"
                          : "text-secondary-token hover:bg-[var(--bg-secondary)] hover:text-primary-token"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <Sparkles className="h-4 w-4 text-[#16D9FF]" />}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-4 border-t border-subtle-token pt-4">
                <a
                  href={siteConfig.googlePlayDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#16D9FF]/30 bg-[#087CFF]/10 px-4 py-3 text-xs font-bold text-[#16D9FF]"
                >
                  <span>{dict.nav.googlePlayProfile}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
