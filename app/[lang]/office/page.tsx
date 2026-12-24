import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { ResponsivePhoto } from "@/components/ResponsivePhoto";
import { getContent } from "@/content";
import { buildWhatsAppUrl, company } from "@/lib/company";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site-config";
import { HEAD_OFFICE_PHOTO } from "@/lib/training-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getContent(lang);
  return buildPageMetadata({
    lang,
    pathWithoutLang: "office",
    title: t.office.metaTitle,
    description: t.office.metaDescription,
  });
}

export default async function OfficePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const otherLang: Locale = locale === "en" ? "id" : "en";
  const t = getContent(locale);
  const generalWaUrl = buildWhatsAppUrl(t.whatsappMessages.general);

  return (
    <PageShell
      lang={locale}
      activeNav="office"
      switchLangHref={`/${otherLang}/office/`}
    >
      <section className="page-banner page-banner-compact">
        <img
          src="/images/generated/gen-hero-pattern.webp"
          alt=""
          width={1280}
          height={720}
          loading="eager"
          decoding="sync"
          className="page-banner-bg"
        />
        <div className="page-banner-overlay" aria-hidden="true" />
        <div className="container page-banner-grid">
          <div>
            <h1>{t.office.h1}</h1>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div className="card card-accent">
            <h2 style={{ marginTop: 0 }}>{t.office.headOfficeHeading}</h2>
            <p className="prose-text" style={{ margin: 0 }}>
              {company.address.fullLine}
            </p>
            <p style={{ margin: 0 }}>
              <a href={company.officePhoneHref}>{t.office.officePhoneLine}</a>
            </p>
            {company.email ? (
              <p style={{ margin: 0 }}>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            ) : null}
            <div className="btn-group" style={{ marginTop: "0.75rem" }}>
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon />
                <span>{t.cta.whatsapp}</span>
              </a>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.office.mapsLinkLabel}
              </a>
            </div>
          </div>

          <figure className="office-figure">
            <ResponsivePhoto
              photo={HEAD_OFFICE_PHOTO}
              alt={t.alt.headOffice}
              sizes="(min-width: 860px) 420px, 100vw"
            />
          </figure>
        </div>
      </section>
    </PageShell>
  );
}
