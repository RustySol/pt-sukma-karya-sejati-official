import { en } from "./en";
import { id } from "./id";
import type { SiteContent } from "./types";
import type { Locale } from "@/lib/site-config";

export function getContent(lang: Locale): SiteContent {
  return lang === "id" ? id : en;
}

export type { SiteContent };
