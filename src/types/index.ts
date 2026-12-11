export type Locale = "ar" | "en" | "tr";

export type LocalizedString = {
  ar: string;
  en: string;
  tr: string;
};

export type LocalizedStringArray = {
  ar: string[];
  en: string[];
  tr: string[];
};

export type ProjectCategory =
  | "web"
  | "mobile"
  | "desktop"
  | "business"
  | "experimental";

export type ProjectStatus = "published" | "development" | "enterprise" | "concept";

export type ContributionType = "personal" | "company";

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  description: LocalizedString;
  category: ProjectCategory;
  status: ProjectStatus;
  contributionType?: ContributionType;
  companyName?: string;
  myRole?: LocalizedString;
  statusLabel: LocalizedString;
  isPublishedApp: boolean;
  technologies: string[];
  platforms: LocalizedStringArray;
  highlights: LocalizedStringArray;
  architectureNotes: LocalizedString;
  featured: boolean;
  googlePlayUrl?: string;
  liveUrl?: string;
  imagePlaceholderLabel: LocalizedString;
  assetPath?: string;
}

export interface PublishedApplication {
  id: string;
  slug: string;
  name: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  category: LocalizedString;
  supportedLanguages: LocalizedStringArray;
  platforms: string[];
  technologies: string[];
  features: LocalizedStringArray;
  googlePlayUrl?: string;
  isPublished?: boolean;
  contributionType?: ContributionType;
  companyName?: string;
  myRole?: LocalizedString;
  statusLabel?: LocalizedString;
  appStoreStatusLabel?: LocalizedString;
  isDirectStoreListing: boolean;
  verificationNote: LocalizedString;
  iconPlaceholder: string;
  iconAssetPath?: string;
  screenshots?: string[];
  screenshotPlaceholders: LocalizedStringArray;
}

export type SkillCategoryKey =
  | "programming"
  | "frameworks"
  | "backend"
  | "architecture";

export interface SkillItem {
  name: string;
  category: SkillCategoryKey;
  roleDescription: LocalizedString;
  productionUseCases: LocalizedStringArray;
  primaryEcosystem: string;
}

export interface SkillGroup {
  key: SkillCategoryKey;
  title: LocalizedString;
  description: LocalizedString;
  skills: SkillItem[];
}

export type BlogCategoryKey =
  | "flutter"
  | "dotnet"
  | "sql-server"
  | "architecture"
  | "ai-tools"
  | "programming-tips";

export interface BlogSection {
  heading: LocalizedString;
  paragraphs: LocalizedStringArray;
  codeSnippet?: {
    language: string;
    caption: LocalizedString;
    code: string;
  };
  keyTakeaways?: LocalizedStringArray;
}

export interface BlogArticle {
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  category: BlogCategoryKey;
  publishedAt: string;
  readingTimeMinutes: number;
  isSampleContent: boolean;
  tags: string[];
  seoKeywords: LocalizedStringArray;
  sections: BlogSection[];
  relatedSlugs: string[];
}

export interface SiteConfig {
  brandName: string;
  tagline: LocalizedString;
  description: LocalizedString;
  siteUrl: string;
  defaultLocale: Locale;
  locales: Locale[];
  googlePlayDeveloperUrl: string;
  googlePlayDeveloperId: string;
  contact: {
    emailPlaceholder: string;
    isEmailConfigured: boolean;
    phone?: string;
    isPhoneConfigured?: boolean;
    githubUrlPlaceholder: string;
    isGithubConfigured: boolean;
    linkedinUrlPlaceholder: string;
    isLinkedinConfigured: boolean;
    instagramUrl?: string;
    isInstagramConfigured?: boolean;
    locationLabel: LocalizedString;
    availabilityLabel: LocalizedString;
  };
  assetsGuide: {
    logoPath: string;
    profilePhotoPath: string;
    appIconsDir: string;
    appScreenshotsDir: string;
    projectImagesDir: string;
  };
}
