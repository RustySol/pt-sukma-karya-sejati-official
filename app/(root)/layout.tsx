import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { getOrganizationJsonLd } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/logo/favicon.ico", sizes: "any" },
      { url: "/logo/sukma-logo-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/logo/sukma-logo-180.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        <JsonLd data={getOrganizationJsonLd()} />
        {children}
      </body>
    </html>
  );
}
