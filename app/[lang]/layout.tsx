import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { getOrganizationJsonLd } from "@/lib/seo";
import { isLocale, LOCALES } from "@/lib/site-config";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/logo/favicon.ico", sizes: "any" },
      { url: "/logo/sukma-logo-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/logo/sukma-logo-180.png", sizes: "180x180" }],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang}>
      <body>
        <JsonLd data={getOrganizationJsonLd()} />
        {children}
      </body>
    </html>
  );
}
