import { SiteConfig } from "@/types";
import rawSiteConfig from "@/content/site.json";

const parsedSiteConfig = rawSiteConfig as SiteConfig;

export const siteConfig: SiteConfig = {
  ...parsedSiteConfig,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || parsedSiteConfig.siteUrl,
};
