import type { Metadata } from "next";
import { company } from "./company";
import { homeHref, siteConfig, type Locale } from "./site-config";

const DEFAULT_OG_IMAGE_PATH = "/images/generated/gen-hero-pattern.webp";

export function absoluteUrl(pathname: string): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withSlash = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
  return `${siteConfig.siteUrl}${withSlash}`;
}

export function absoluteAssetUrl(assetPath: string): string {
  const cleanPath = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${siteConfig.siteUrl}${cleanPath}`;
}

export function buildPageMetadata(options: {
  lang: Locale;
  pathWithoutLang: string;
  title: string;
  description: string;
  imagePath?: string;
  availableLanguages?: readonly Locale[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const {
    lang,
    pathWithoutLang,
    title,
    description,
    imagePath,
    availableLanguages = ["en", "id"],
    type = "website",
    publishedTime,
    modifiedTime,
  } = options;

  const trimmedPath = pathWithoutLang.replace(/^\/+|\/+$/g, "");
  const isHome = trimmedPath === "";
  const suffix = trimmedPath ? `/${trimmedPath}/` : "/";
  const canonicalUrl = isHome
    ? absoluteUrl(homeHref(lang))
    : absoluteUrl(`/${lang}${suffix}`);

  const languages: Record<string, string> = {};
  if (isHome) {
    if (availableLanguages.includes("en")) {
      languages.en = absoluteUrl(homeHref("en"));
    }
    if (availableLanguages.includes("id")) {
      languages.id = absoluteUrl(homeHref("id"));
    }
    if (availableLanguages.includes("id")) {
      languages["x-default"] = absoluteUrl(homeHref("id"));
    } else if (availableLanguages.includes("en")) {
      languages["x-default"] = absoluteUrl(homeHref("en"));
    }
  } else {
    if (availableLanguages.includes("en")) {
      languages.en = absoluteUrl(`/en${suffix}`);
    }
    if (availableLanguages.includes("id")) {
      languages.id = absoluteUrl(`/id${suffix}`);
    }
    if (availableLanguages.includes("en")) {
      languages["x-default"] = absoluteUrl(`/en${suffix}`);
    } else if (availableLanguages.includes("id")) {
      languages["x-default"] = absoluteUrl(`/id${suffix}`);
    }
  }

  const ogImageUrl = absoluteAssetUrl(imagePath || DEFAULT_OG_IMAGE_PATH);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: company.name,
      locale: lang === "id" ? "id_ID" : "en_US",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1280,
          height: 720,
          alt: company.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: `${siteConfig.siteUrl}/`,
    logo: absoluteAssetUrl("/logo/sukma-logo-512.png"),
    foundingDate: company.established,
    telephone: company.officePhoneSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.streetAddress,
      addressLocality: company.address.addressLocality,
      addressRegion: company.address.addressRegion,
      postalCode: company.address.postalCode,
      addressCountry: company.address.addressCountry,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: company.whatsappBaseUrl,
        availableLanguage: ["en", "id"],
      },
      {
        "@type": "ContactPoint",
        contactType: "office",
        telephone: company.officePhoneSchema,
        availableLanguage: ["en", "id"],
      },
    ],
  };
}

export function getArticleJsonLd(article: {
  title: string;
  description: string;
  date: string;
  updated?: string;
  cover?: string;
  lang: Locale;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated || article.date,
    inLanguage: article.lang,
    mainEntityOfPage: absoluteUrl(`/${article.lang}/articles/${article.slug}/`),
    ...(article.cover ? { image: absoluteAssetUrl(article.cover) } : {}),
    publisher: {
      "@type": "Organization",
      name: company.name,
      url: `${siteConfig.siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: absoluteAssetUrl("/logo/sukma-logo-512.png"),
      },
    },
  };
}
