import { PublishedApplication } from "@/types";
import rawApplications from "@/content/applications.json";

export const publishedApplicationsData: PublishedApplication[] =
  rawApplications.items as PublishedApplication[];
