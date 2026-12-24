import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryChips } from "@/components/CountryChips";
import { SwirlDivider } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { ResponsivePhoto } from "@/components/ResponsivePhoto";
import { getContent } from "@/content";
import { company } from "@/lib/company";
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
    pathWithoutLang: "about",
    title: t.about.metaTitle,
    description: t.about.metaDescription,
  });
}

export default async function AboutPage({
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
  const rows = t.about.licenceRows;

  return (
    <PageShell
      lang={locale}
      activeNav="about"
      switchLangHref={`/${otherLang}/about/`}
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
        <div className="container page-banner-grid has-emblem">
          <div>
            <h1>{t.about.h1}</h1>
          </div>

          <div className="page-banner-emblem" aria-hidden="true">
            <svg
              className="page-banner-emblem-rings"
              viewBox="0 0 180 180"
              fill="none"
            >
              <circle
                cx="90"
                cy="90"
                r="82"
                stroke="#EDAF38"
                strokeWidth="1.5"
                strokeOpacity="0.65"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                stroke="#FFDE59"
                strokeWidth="1"
                strokeDasharray="5 5"
                strokeOpacity="0.55"
              />
            </svg>
            <img
              src="/logo/sukma-logo.svg"
              alt=""
              width={84}
              height={84}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* About text + Head office portrait photo */}
      <section className="section">
        <div className="container split-grid">
          <div className="prose-text">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <figure className="office-figure">
            <ResponsivePhoto
              photo={HEAD_OFFICE_PHOTO}
              alt={t.alt.headOffice}
              sizes="(min-width: 860px) 380px, 100vw"
            />
            <figcaption>{t.about.headOfficeCaption}</figcaption>
          </figure>
        </div>
      </section>

      <SwirlDivider />

      {/* Vision and Mission */}
      <section className="section section-subtle">
        <div className="container vision-mission-grid">
          <article className="card card-accent vision-card">
            <h2 style={{ marginTop: 0 }}>{t.about.visionHeading}</h2>
            <p className="vision-statement">{t.about.visionBody}</p>
          </article>

          <article className="card card-accent-gold mission-card">
            <h2 style={{ marginTop: 0 }}>{t.about.missionHeading}</h2>
            <p className="mission-statement">{t.about.missionBody}</p>
          </article>
        </div>
      </section>

      {/* Licence table */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{t.about.licenceHeading}</h2>
          </div>
          <div className="table-wrap">
            <table className="licence-table">
              <tbody>
                <tr>
                  <th scope="row">{rows.companyLabel}</th>
                  <td>{company.name}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.typeLabel}</th>
                  <td>{rows.typeValue}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.sip3miLabel}</th>
                  <td>{company.sip3mi}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.issuedLabel}</th>
                  <td>{company.sip3miIssued}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.statusLabel}</th>
                  <td>{rows.statusValue}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.establishedLabel}</th>
                  <td>{company.established}</td>
                </tr>
                <tr>
                  <th scope="row">{rows.headOfficeLabel}</th>
                  <td>{company.address.shortLine}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1.25rem" }}>
            <a
              href={company.siskop2miProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t.about.siskop2miLinkLabel}
            </a>
          </p>
        </div>
      </section>

      {/* Countries of placement */}
      <section className="section section-soft-blue">
        <div className="container">
          <CountryChips
            heading={t.shared.countriesHeading}
            note={t.shared.countriesNote}
          />
        </div>
      </section>
    </PageShell>
  );
}
