import type { MetadataRoute } from "next";
import { getArticleLanguages, getPublishedArticles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/seo";
import { homeHref, LOCALES } from "@/lib/site-config";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "",
  "employers",
  "job-seekers",
  "about",
  "office",
  "articles",
  "contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const segment of STATIC_PATHS) {
    const isHome = segment === "";
    const enUrl = isHome
      ? absoluteUrl(homeHref("en"))
      : absoluteUrl(`/en/${segment}/`);
    const idUrl = isHome
      ? absoluteUrl(homeHref("id"))
      : absoluteUrl(`/id/${segment}/`);
    const defaultUrl = isHome ? idUrl : enUrl;

    for (const lang of LOCALES) {
      entries.push({
        url: lang === "en" ? enUrl : idUrl,
        alternates: {
          languages: {
            en: enUrl,
            id: idUrl,
            "x-default": defaultUrl,
          },
        },
      });
    }
  }

  for (const lang of LOCALES) {
    const articles = getPublishedArticles(lang);
    for (const article of articles) {
      const available = getArticleLanguages(article.slug);
      const languages: Record<string, string> = {};
      if (available.includes("en")) {
        languages.en = absoluteUrl(`/en/articles/${article.slug}/`);
      }
      if (available.includes("id")) {
        languages.id = absoluteUrl(`/id/articles/${article.slug}/`);
      }
      if (available.includes("en")) {
        languages["x-default"] = absoluteUrl(`/en/articles/${article.slug}/`);
      } else if (available.includes("id")) {
        languages["x-default"] = absoluteUrl(`/id/articles/${article.slug}/`);
      }

      entries.push({
        url: absoluteUrl(`/${lang}/articles/${article.slug}/`),
        lastModified: article.updated || article.date,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
