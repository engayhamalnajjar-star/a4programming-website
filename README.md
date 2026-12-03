# A4Programming — Official Portfolio & Software Engineering Platform

A production-ready, multilingual (**Arabic RTL default**, **English LTR**, **Turkish LTR**) personal portfolio, software systems showcase, published Google Play applications directory, and technical blog built for **A4Programming**.

---

## 1. Technology Stack & Architecture

- **Framework**: Next.js (App Router) with Static Export (`output: "export"`)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + Custom CSS Design Tokens (Dark-First + Light Theme)
- **Icons & Motion**: Lucide React + Framer Motion
- **Internationalization (i18n)**: Full localized static routing (`/ar`, `/en`, `/tr`) + root Arabic default (`/`) with automatic `dir="rtl"` / `dir="ltr"` synchronization
- **Deployment Target**: Cloudflare Pages (`/out` static output directory)

### Project Directory Structure

```text
a4programming/
├── public/
│   └── assets/
│       ├── brand/                  # Official logo assets (logo.svg)
│       ├── profile/                # Personal/profile photo placeholder
│       ├── applications/
│       │   ├── icons/              # Published Google Play app icons
│       │   └── screenshots/        # Published Google Play app screenshots
│       └── projects/               # Portfolio project preview images
├── src/
│   ├── app/
│   │   ├── [lang]/                 # Localized static routes (/ar, /en, /tr)
│   │   │   ├── about/page.tsx
│   │   │   ├── applications/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── skills/page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── about/page.tsx          # Root default (Arabic) routes
│   │   ├── applications/page.tsx
│   │   ├── blog/
│   │   ├── contact/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── globals.css             # Dark/Light theme tokens & RTL typography
│   │   ├── layout.tsx              # Root HTML layout & Google Fonts
│   │   ├── page.tsx                # Root Home page
│   │   ├── robots.ts               # Static robots.txt generator
│   │   └── sitemap.ts              # Static multilingual sitemap.xml generator
│   ├── components/
│   │   ├── applications/
│   │   │   └── ApplicationCard.tsx
│   │   ├── blog/
│   │   │   └── BlogCard.tsx
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   └── HomeView.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── SiteShell.tsx
│   │   │   └── ThemeProvider.tsx
│   │   ├── navigation/
│   │   │   └── Navbar.tsx
│   │   ├── pages/
│   │   │   ├── AboutView.tsx
│   │   │   ├── ApplicationsView.tsx
│   │   │   ├── BlogArticleView.tsx
│   │   │   ├── BlogListView.tsx
│   │   │   ├── ContactView.tsx
│   │   │   ├── ProjectsView.tsx
│   │   │   └── SkillsView.tsx
│   │   ├── projects/
│   │   │   └── ProjectCard.tsx
│   │   └── ui/
│   │       ├── BrandLogo.tsx
│   │       └── SectionHeader.tsx
│   ├── data/
│   │   ├── applications.ts         # Published Google Play applications data
│   │   ├── blog.ts                 # Multilingual technical blog articles
│   │   ├── projects.ts             # Portfolio software projects data
│   │   ├── site.ts                 # Central site & contact settings
│   │   └── skills.ts               # Technical skills & ecosystems data
│   ├── i18n/
│   │   ├── LocaleContext.tsx       # Language state & RTL/LTR manager
│   │   └── dictionaries.ts         # Arabic, English, and Turkish UI translations
│   ├── lib/
│   │   └── seo.ts                  # Localized OpenGraph, Twitter & Canonical helper
│   └── types/
│       └── index.ts                # Strongly typed TypeScript interfaces
└── next.config.ts                  # Configured with output: "export"
```

---

## 2. Installation & Local Development

### Prerequisites
- Node.js `v20+` or `v22+`
- `npm`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run ESLint verification
npm run lint

# 4. Build static production export (generates /out)
npm run build
```

---

## 3. How to Add a New Published Application

All published mobile applications are stored in [`src/data/applications.ts`](./src/data/applications.ts).

1. Place your application icon in `public/assets/applications/icons/<app-slug>-icon.png`.
2. Place screenshots in `public/assets/applications/screenshots/`.
3. Open `src/data/applications.ts` and append a new `PublishedApplication` object to `publishedApplicationsData`:

```ts
{
  id: "new-app-id",
  slug: "new-app-slug",
  name: {
    ar: "اسم التطبيق بالعربية",
    en: "Application Name in English",
    tr: "Türkçe Uygulama Adı",
  },
  shortDescription: {
    ar: "وصف مختصر للتطبيق...",
    en: "Short description of the app...",
    tr: "Uygulamanın kısa açıklaması...",
  },
  fullDescription: {
    ar: "وصف تفصيلي...",
    en: "Detailed description...",
    tr: "Detaylı açıklama...",
  },
  category: {
    ar: "الأدوات",
    en: "Utilities",
    tr: "Araçlar",
  },
  supportedLanguages: {
    ar: ["العربية", "الإنجليزية"],
    en: ["Arabic", "English"],
    tr: ["Arapça", "İngilizce"],
  },
  platforms: ["Android (Google Play)"],
  technologies: ["Flutter", "Dart", "Firebase"],
  features: {
    ar: ["ميزة 1", "ميزة 2"],
    en: ["Feature 1", "Feature 2"],
    tr: ["Özellik 1", "Özellik 2"],
  },
  googlePlayUrl: "https://play.google.com/store/apps/details?id=your.package.name",
  isDirectStoreListing: true,
  verificationNote: {
    ar: "متاح على متجر Google Play.",
    en: "Available on Google Play.",
    tr: "Google Play'de mevcut.",
  },
  iconPlaceholder: "NA",
  iconAssetPath: "/assets/applications/icons/new-app-icon.png",
  screenshotPlaceholders: {
    ar: ["الشاشة الرئيسية", "شاشة الإعدادات"],
    en: ["Home Screen", "Settings Screen"],
    tr: ["Ana Ekran", "Ayarlar Ekranı"],
  },
}
```

---

## 4. How to Add a New Software Project

All portfolio projects are stored in [`src/data/projects.ts`](./src/data/projects.ts).

1. Open `src/data/projects.ts`.
2. Add a new `ProjectItem` entry to `projectsData`.
3. Set `category` to `"mobile"`, `"desktop"`, `"business"`, or `"experimental"`.
4. Set `isPublishedApp: true` if the project is a live published store app, or `false` if it is a private/enterprise system or development project.
5. Set `featured: true` if you want it highlighted on the Home page.

---

## 5. How to Publish or Edit Blog Articles

Blog articles and categories are managed in [`src/data/blog.ts`](./src/data/blog.ts).

1. Open `src/data/blog.ts`.
2. Add a new `BlogArticle` object to `blogArticlesData` (or edit the existing sample articles).
3. Set `isSampleContent: false` once you publish your own finalized article so the "Editable Sample Content" badge is hidden.
4. Run `npm run build` — Next.js will automatically pre-render the static article pages for `/ar/blog/<slug>`, `/en/blog/<slug>`, `/tr/blog/<slug>`, and `/blog/<slug>`, and include them in `sitemap.xml`.

---

## 6. Configuring Contact Info & Custom Domain

Open [`src/data/site.ts`](./src/data/site.ts) to update:
- `siteUrl`: Your custom domain (or set `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages environment variables).
- `contact.emailPlaceholder`: Your official email address.
- `contact.githubUrlPlaceholder`: Your GitHub profile URL.
- `contact.linkedinUrlPlaceholder`: Your LinkedIn profile URL.

---

## 7. Deploying to Cloudflare Pages

This project is pre-configured with `output: "export"` in `next.config.ts` and generates a pure static website inside `/out`.

### Option A: Git Integration (Recommended)
1. Push this repository to GitHub or GitLab.
2. In the **Cloudflare Dashboard**, go to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variables (optional)**:
     - `NODE_VERSION`: `22`
     - `NEXT_PUBLIC_SITE_URL`: `https://your-custom-domain.com`
4. Click **Save and Deploy**.

### Option B: Direct Upload via Wrangler CLI
```bash
npm run build
npx wrangler pages deploy out --project-name=a4programming
```
