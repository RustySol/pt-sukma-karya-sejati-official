import type { Metadata } from "next";
import Link from "next/link";
import { id as idContent } from "@/content/id";
import { company } from "@/lib/company";
import { absoluteAssetUrl, absoluteUrl } from "@/lib/seo";

const ogImage = absoluteAssetUrl("/images/generated/gen-hero-pattern.webp");

export const metadata: Metadata = {
  title: idContent.home.metaTitle,
  description: idContent.home.metaDescription,
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      en: absoluteUrl("/en/"),
      id: absoluteUrl("/id/"),
      "x-default": absoluteUrl("/en/"),
    },
  },
  openGraph: {
    title: idContent.home.metaTitle,
    description: idContent.home.metaDescription,
    url: absoluteUrl("/"),
    siteName: company.name,
    locale: "id_ID",
    type: "website",
    images: [{ url: ogImage, width: 1280, height: 720, alt: company.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: idContent.home.metaTitle,
    description: idContent.home.metaDescription,
    images: [ogImage],
  },
};

export default function RootLandingPage() {
  return (
    <main className="root-landing">
      <div className="root-card">
        <img
          src="/logo/sukma-logo.svg"
          alt={idContent.alt.logo}
          width={76}
          height={76}
          className="root-card-logo"
        />
        <h1>{company.name}</h1>
        <p className="root-card-tagline">{company.tagline}</p>
        <div className="root-card-actions">
          <Link href="/id/" hrefLang="id" className="btn btn-primary">
            Bahasa Indonesia
          </Link>
          <Link href="/en/" hrefLang="en" className="btn btn-outline">
            English
          </Link>
        </div>
      </div>
    </main>
  );
}
