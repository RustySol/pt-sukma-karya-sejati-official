const DEFAULT_SITE_URL = "http://localhost:3000";

function normalizeSiteUrl(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) {
    return DEFAULT_SITE_URL;
  }
  return trimmed.replace(/\/+$/, "");
}

export const siteConfig = {
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  /**
   * Controls whether training photos in public/images/photos/ (excluding
   * head-office-building.*) are rendered on the site. Default is false.
   * Can be enabled at build time via NEXT_PUBLIC_SHOW_TRAINING_PHOTOS=true.
   */
  showTrainingPhotos:
    process.env.NEXT_PUBLIC_SHOW_TRAINING_PHOTOS === "true" || false,
} as const;

export type Locale = "en" | "id";

export const LOCALES: readonly Locale[] = ["en", "id"] as const;

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "id";
}

export function homeHref(lang: Locale): string {
  return lang === "id" ? "/" : "/en/";
}
