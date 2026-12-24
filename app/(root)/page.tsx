import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { id as idContent } from "@/content/id";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  lang: "id",
  pathWithoutLang: "",
  title: idContent.home.metaTitle,
  description: idContent.home.metaDescription,
});

export default function RootHomePage() {
  return <HomePage locale="id" />;
}
