import { BlogArticle, BlogCategoryKey, LocalizedString } from "@/types";
import rawBlog from "@/content/blog.json";

export const blogCategories = rawBlog.categories as Record<
  BlogCategoryKey,
  LocalizedString
>;

export const blogArticlesData: BlogArticle[] =
  rawBlog.articles as BlogArticle[];
