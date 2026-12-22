import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "./site-config";

export interface ArticleSummary {
  slug: string;
  lang: Locale;
  title: string;
  description: string;
  date: string;
  updated?: string;
  cover?: string;
  coverAlt?: string;
}

export interface Article extends ArticleSummary {
  html: string;
}

interface RawFrontMatter {
  title?: unknown;
  description?: unknown;
  date?: unknown;
  updated?: unknown;
  slug?: unknown;
  cover?: unknown;
  coverAlt?: unknown;
  draft?: unknown;
}

const ARTICLES_ROOT = path.join(process.cwd(), "content", "articles");

function formatIsoDate(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return undefined;
}

function normalizeCoverPath(cover: unknown): string | undefined {
  if (typeof cover !== "string") return undefined;
  const trimmed = cover.trim();
  if (!trimmed) return undefined;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function readArticleFile(lang: Locale, filePath: string): Article | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as RawFrontMatter;

  if (data.draft === true) {
    return null;
  }

  const fileSlug = path.basename(filePath, path.extname(filePath));
  const slug =
    typeof data.slug === "string" && data.slug.trim()
      ? data.slug.trim()
      : fileSlug;
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const description =
    typeof data.description === "string" ? data.description.trim() : "";
  const date = formatIsoDate(data.date);

  if (!slug || !title || !description || !date) {
    return null;
  }

  const updated = formatIsoDate(data.updated);
  const cover = normalizeCoverPath(data.cover);
  const coverAlt =
    typeof data.coverAlt === "string" ? data.coverAlt.trim() : undefined;

  const html = marked.parse(parsed.content, { async: false }) as string;

  return {
    slug,
    lang,
    title,
    description,
    date,
    ...(updated ? { updated } : {}),
    ...(cover ? { cover } : {}),
    ...(coverAlt ? { coverAlt } : {}),
    html,
  };
}

export function getPublishedArticles(lang: Locale): ArticleSummary[] {
  const dir = path.join(ARTICLES_ROOT, lang);
  if (!fs.existsSync(dir)) {
    return [];
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const articles: ArticleSummary[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) {
      continue;
    }
    const article = readArticleFile(lang, path.join(dir, entry.name));
    if (article) {
      const { html: _html, ...summary } = article;
      void _html;
      articles.push(summary);
    }
  }

  articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return articles;
}

export function getPublishedArticle(
  lang: Locale,
  slug: string,
): Article | null {
  const dir = path.join(ARTICLES_ROOT, lang);
  if (!fs.existsSync(dir)) {
    return null;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) {
      continue;
    }
    const article = readArticleFile(lang, path.join(dir, entry.name));
    if (article && article.slug === slug) {
      return article;
    }
  }

  return null;
}

export function getArticleLanguages(slug: string): Locale[] {
  const langs: Locale[] = [];
  if (getPublishedArticle("en", slug)) {
    langs.push("en");
  }
  if (getPublishedArticle("id", slug)) {
    langs.push("id");
  }
  return langs;
}

export function formatArticleDate(isoDate: string, lang: Locale): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
