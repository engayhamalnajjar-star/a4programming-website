# A4Programming — Complete Project Handoff & Architecture Guide

> **Purpose:** This document gives any developer or AI assistant opening this project in another IDE complete context about the architecture, design system, content/CMS workflow, deployment infrastructure, strict brand rules, and every customization implemented so far.

---

## 1. Project Overview & Tech Stack

- **Brand:** `A4Programming`
- **Live Website (Cloudflare Workers Static Assets):** https://a4programming-website.eng-ayhamalnajjar.workers.dev
- **GitHub Repository:** https://github.com/engayhamalnajjar-star/a4programming-website (`main` branch)
- **Visual CMS Dashboard (Pages CMS):** https://app.pagescms.org (sign in with GitHub → select `engayhamalnajjar-star/a4programming-website`, branch `main`)
- **Framework:** Next.js `16.4.6` (App Router, Static Export `output: "export"` → `/out`)
- **Language:** TypeScript (Strict Mode) + React `19.3`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/turbopack`) + Custom CSS Design Tokens in `src/app/globals.css`
- **Motion & Icons:** Framer Motion + Lucide React
- **Languages (i18n):** Arabic (`ar`, RTL default at `/` and `/ar`), English (`en`, LTR at `/en`), Turkish (`tr`, LTR at `/tr`)
- **Themes:** Dark-first cinematic theme (`#050914` / `#0A1222`, Electric Blue `#087CFF`, Cyan `#16D9FF`, Metallic Silver `#DCE3EC`) + Light theme toggle (hydration-safe via `useSyncExternalStore` in `src/components/layout/ThemeProvider.tsx`)

---

## 2. Connected Accounts & Public Links (No Secrets Stored Here)

| Service / Platform | Account / Public URL | Notes |
| --- | --- | --- |
| **GitHub Repository** | https://github.com/engayhamalnajjar-star/a4programming-website | Source of truth for code, `src/content/*.json`, and `public/assets/*` |
| **Cloudflare Deployment** | Project name: `a4programming-website` <br> Live URL: https://a4programming-website.eng-ayhamalnajjar.workers.dev | Auto-deploys on every push to `main` using `wrangler.jsonc` |
| **Pages CMS** | https://app.pagescms.org | Connected to GitHub repo via `.pages.yml`; saves edits directly to `main` |
| **Google Play Developer** | https://play.google.com/store/apps/developer?id=Syrian+Star&hl=en | Official developer ID: `Syrian Star` |
| **LinkedIn** | https://www.linkedin.com/in/ayham-alnajjar-11731a102 | Displayed in Contact page and Footer |
| **Official Email** | `a.04.programming@gmail.com` | Displayed in Contact page (`mailto:`) and Footer |
| **GitHub Profile Link on UI** | **Intentionally hidden** (`isGithubConfigured: false`) | Do NOT re-add GitHub link to Contact page or Footer unless requested |

---

## 3. Strict Brand, Content & Business Rules (Important!)

Any future developer or AI assistant MUST respect these decisions:

1. **Founder Attribution Placement:**
   - Exact string: `FOUNDED & LED BY AYHAM ALNAJJAR` (ALWAYS in English uppercase across Arabic, English, and Turkish).
   - **Location:** Shown **ONLY** in the Footer (`src/components/layout/Footer.tsx`) under the footer brand logo.
   - **Do NOT** place personal name/founder attribution in the Navbar/Header or Hero.
2. **Experience Duration:**
   - Experience is **`10+ years`** (`+10 سنوات` / `10+ Years` / `10+ Yıl`) across all languages and pages. Do NOT revert to `6+ years`.
3. **Core Skills & Services:**
   - Must include **`ASP.NET Core`** and **Web Development (بناء وتطوير مواقع الويب)** alongside `C#`, `.NET`, `SQL Server`, `Flutter`, `Dart`, `Firebase`, `TypeScript`, and `Next.js`.
4. **Project & Application Status Rules:**
   - **LAMMA (لمّة):** Published on Google Play (`isPublishedApp: true` / `isPublished: true`) with direct store link: `https://play.google.com/store/apps/details?id=com.a4programming.lamma_app`.
   - **Apple App Store:** Marked as **`App Store: قيد التطوير` / `App Store: In Development`** for mobile applications (no fake App Store download links).
   - **MOQAWALATY (مقاولاتي)** & **TKKRAM (تكرم):** Published applications with active users (`isPublishedApp: true` / `isPublished: true`).
   - **BestRate / BeatRate:** Marked as a **Company Project** (`contributionType: "company"`, `companyName: "Salah Soft Company"`).
5. **Company vs. Personal Attribution System:**
   - Both `ProjectItem` and `PublishedApplication` support:
     - `contributionType`: `"personal"` or `"company"`
     - `companyName`: Company name (e.g., `"Salah Soft Company"`)
     - `myRole`: Localized role description (`ar`, `en`, `tr`)
   - Both `personal` and `company` badges and `myRole` render on `ProjectCard.tsx` and `ApplicationCard.tsx`.
6. **No Placeholder Captions Under Project Cards:**
   - The `(عنصر نائب)` caption under project visual frames was intentionally removed from `ProjectCard.tsx`.

---

## 4. Content & Visual CMS Architecture (`Pages CMS`)

All editable website content is stored as JSON in `src/content/` and loaded with full TypeScript types via `src/data/*.ts`:

| JSON Content File | TypeScript Loader | What It Controls |
| --- | --- | --- |
| `src/content/site.json` | `src/data/site.ts` | Brand name, site URL, contact email/LinkedIn, Google Play developer URL, logo path |
| `src/content/projects.json` | `src/data/projects.ts` | Portfolio projects, images (`assetPath`), company/personal attribution, tech stacks |
| `src/content/applications.json` | `src/data/applications.ts` | Mobile apps, real icons (`iconAssetPath`), real UI screenshots (`screenshots[]`), store links |
| `src/content/skills.json` | `src/data/skills.ts` | Technical skill groups (`programming`, `frameworks`, `backend`, `architecture`) |
| `src/content/blog.json` | `src/data/blog.ts` | Multilingual technical blog articles & categories |

### Media & Image Rendering
- **Pages CMS config:** `.pages.yml` (`media.input: public/assets`, `media.output: /assets`).
- **Project Images (`ProjectCard.tsx`):** Automatically renders `project.assetPath` inside the glowing centerpiece frame whenever a real image is uploaded (falls back to domain icon if missing or `-placeholder.svg`).
- **Application Icons & Screenshots (`ApplicationCard.tsx`):**
  - Renders `app.iconAssetPath` inside both the app header icon and mockup fallback.
  - Renders `app.screenshots[]` (uploaded via `App Screenshots` in Pages CMS) inside the interactive `9:16` smartphone mockup with selector pills (`01`, `02`, `03`, ...).

### Existing Uploaded Visual Assets (`public/assets/`)
- Brand & 3D Abstract Art:
  - `public/assets/brand/logo.PNG` (Official A4 monogram)
  - `public/assets/brand/hero-3d-sculpture.jpg`
  - `public/assets/projects/abstract-systems-art.jpg`
  - `public/assets/projects/abstract-mobile-art.jpg`
- Uploaded Project/App Icons (via Pages CMS):
  - `public/assets/BestRate55.ico`
  - `public/assets/Majma Al-Thakireen.JPG`
  - `public/assets/MOQAWALATY.JPG`
  - `public/assets/TKKRAM.JPG`
  - `public/assets/Syrian Currency Converter.JPG`
  - `public/assets/Learning With Mayyar.JPG`

---

## 5. Cloudflare Deployment Configuration

The site is deployed on **Cloudflare Workers Static Assets** (zero server runtime needed, 100% static export):

- **Config file:** `wrangler.jsonc`
  ```jsonc
  {
    "name": "a4programming-website",
    "compatibility_date": "2026-01-01",
    "assets": {
      "directory": "./out",
      "not_found_handling": "404-page"
    }
  }
  ```
- **Cloudflare Build Settings:**
  - **Build command:** `npm run build`
  - **Deploy command:** `npx wrangler deploy`
  - **Production branch:** `main`
- **Important:** Do NOT use `opennextjs-cloudflare` — `next.config.ts` uses `output: "export"` and `wrangler.jsonc` deploys `./out` directly.

---

## 6. Developer Workflow (When Moving to a New IDE / Machine)

### First-Time Setup
```powershell
git clone https://github.com/engayhamalnajjar-star/a4programming-website.git
cd a4programming-website
npm install
npm run dev
```
Open http://localhost:3000.

### Important Sync Rule (Because Pages CMS Commits to `main`)
Whenever you make local code edits after editing content in **Pages CMS**, always pull/rebase before pushing:
```powershell
git pull --rebase origin main
npx tsc --noEmit
npm run lint
npm run build
git push
```

### Troubleshooting Tips
- **Pages CMS shows `"Draft needs attention — The content configuration changed"`:**
  This happens only when `.pages.yml` changes while a browser has an old local draft cached. Click **Discard draft** or clear `Local Storage` for `https://app.pagescms.org` (`F12 → Application → Local Storage → Clear`) and refresh.
- **Hydration Error on Theme Switcher:**
  Already solved using `useSyncExternalStore` in `src/components/layout/ThemeProvider.tsx`. Do not replace it with `useState(() => localStorage.getItem(...))`.
- **Custom Domain Setup (Future):**
  1. Add your custom domain in Cloudflare Dashboard → `a4programming-website` → **Settings → Domains & Routes**.
  2. Update `Site URL` in **Pages CMS → Site Settings** (`src/content/site.json`) so canonical URLs, `sitemap.xml`, and Open Graph tags point to the new domain.
