import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryChips } from "@/components/CountryChips";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectorIcon, SwirlDivider, WhatsAppIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { ResponsivePhoto } from "@/components/ResponsivePhoto";
import { getContent } from "@/content";
import { buildWhatsAppUrl, company } from "@/lib/company";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site-config";
import {
  getTrainingPhotos,
  JOB_SEEKERS_PHOTO_KEYS,
  type TrainingPhotoKey,
} from "@/lib/training-photos";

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
    pathWithoutLang: "job-seekers",
    title: t.jobSeekers.metaTitle,
    description: t.jobSeekers.metaDescription,
  });
}

export default async function JobSeekersPage({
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
  const jobSeekerWaUrl = buildWhatsAppUrl(t.whatsappMessages.jobSeeker);
  const trainingPhotos = getTrainingPhotos(JOB_SEEKERS_PHOTO_KEYS);

  return (
    <PageShell
      lang={locale}
      activeNav="jobseekers"
      switchLangHref={`/${otherLang}/job-seekers/`}
    >
      {/* Banner */}
      <section className="page-banner">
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
        <div className="container page-banner-grid has-media">
          <div>
            <h1>{t.jobSeekers.h1}</h1>
            <p className="page-banner-lead">{t.jobSeekers.intro}</p>
            <div className="btn-group">
              <a
                href={jobSeekerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <WhatsAppIcon />
                <span>{t.cta.whatsapp}</span>
              </a>
            </div>
          </div>

          <div className="page-banner-art">
            <img
              src="/images/generated/gen-jobseekers.webp"
              alt=""
              width={1152}
              height={864}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Check licence first */}
      <section className="section">
        <div className="container">
          <div className="info-panel">
            <h2 style={{ marginTop: 0 }}>{t.jobSeekers.checkHeading}</h2>
            <p className="prose-text">{t.jobSeekers.checkBody}</p>
            <div className="btn-group">
              <a
                href={company.siskop2miHome}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t.jobSeekers.checkLinkLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Types of work */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <h2>{t.jobSeekers.workTypesHeading}</h2>
          </div>
          <ul className="sector-grid">
            {t.shared.sectors.map((sector, index) => (
              <li key={sector} className="sector-tile">
                <span className="sector-icon">
                  <SectorIcon index={index} />
                </span>
                <span>{sector}</span>
              </li>
            ))}
          </ul>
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

      {/* What to tell us + Caution + visual */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div>
              <div className="section-header">
                <h2>{t.jobSeekers.tellUsHeading}</h2>
              </div>
              <ul className="check-list">
                {t.jobSeekers.tellUsItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="caution-panel" style={{ marginTop: "1.5rem" }}>
                <p style={{ margin: 0 }}>{t.jobSeekers.cautionLine}</p>
              </div>
            </div>

            <div className="illustration-panel">
              <img
                src="/images/generated/gen-jobseekers.webp"
                alt=""
                width={1152}
                height={864}
                loading="lazy"
              />
            </div>
          </div>

          {trainingPhotos.length > 0 ? (
            <div className="photo-grid" style={{ marginTop: "2rem" }}>
              {trainingPhotos.map((photo) => (
                <figure key={photo.key} className="photo-card">
                  <ResponsivePhoto
                    photo={photo}
                    alt={t.alt.training[photo.key as TrainingPhotoKey]}
                    sizes="(min-width: 920px) 30vw, (min-width: 560px) 46vw, 100vw"
                  />
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <SwirlDivider />

      {/* Enquiry form */}
      <section className="section section-subtle">
        <div className="container">
          <EnquiryForm
            content={t.enquiryForm}
            defaultAudience="jobSeeker"
            idPrefix="jobseekers-enquiry"
          />
        </div>
      </section>
    </PageShell>
  );
}
