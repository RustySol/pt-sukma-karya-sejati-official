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
  EMPLOYERS_PHOTO_KEYS,
  getTrainingPhotos,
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
    pathWithoutLang: "employers",
    title: t.employers.metaTitle,
    description: t.employers.metaDescription,
  });
}

export default async function EmployersPage({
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
  const employerWaUrl = buildWhatsAppUrl(t.whatsappMessages.employer);
  const trainingPhotos = getTrainingPhotos(EMPLOYERS_PHOTO_KEYS);

  return (
    <PageShell
      lang={locale}
      activeNav="employers"
      switchLangHref={`/${otherLang}/employers/`}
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
            <h1>{t.employers.h1}</h1>
            <p className="page-banner-lead">{t.employers.intro}</p>
            <div className="btn-group">
              <a
                href={employerWaUrl}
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
              src="/images/generated/gen-employers.webp"
              alt=""
              width={1152}
              height={864}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* What to include */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{t.employers.includeHeading}</h2>
          </div>
          <ul className="check-list">
            {t.employers.includeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="prose-text">{t.employers.replyNote}</p>
        </div>
      </section>

      {/* Sectors */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <h2>{t.employers.sectorsHeading}</h2>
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

      {/* Countries */}
      <section className="section section-soft-blue">
        <div className="container">
          <CountryChips
            heading={t.shared.countriesHeading}
            note={t.shared.countriesNote}
          />
        </div>
      </section>

      {/* Preparation and training */}
      <section className="section">
        <div className="container">
          {trainingPhotos.length > 0 ? (
            <>
              <div className="section-header">
                <h2>{t.employers.preparationHeading}</h2>
                <p>{t.employers.preparationBody}</p>
              </div>
              <div className="photo-grid">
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
            </>
          ) : (
            <div className="split-grid">
              <div>
                <div className="section-header">
                  <h2>{t.employers.preparationHeading}</h2>
                </div>
                <div className="prose-text">
                  <p>{t.employers.preparationBody}</p>
                </div>
              </div>
              <div className="illustration-panel">
                <img
                  src="/images/generated/gen-employers.webp"
                  alt=""
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <SwirlDivider />

      {/* Check our licence */}
      <section className="section section-subtle">
        <div className="container">
          <div className="info-panel">
            <h2 style={{ marginTop: 0 }}>{t.employers.licenceHeading}</h2>
            <p className="prose-text">{t.employers.licenceBody}</p>
            <p style={{ marginBottom: 0 }}>
              <a
                href={company.siskop2miProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.footer.check}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="section">
        <div className="container">
          {trainingPhotos.length > 0 ? (
            <div className="split-grid">
              <EnquiryForm
                content={t.enquiryForm}
                defaultAudience="employer"
                idPrefix="employers-enquiry"
              />
              <div className="illustration-panel">
                <img
                  src="/images/generated/gen-employers.webp"
                  alt=""
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <EnquiryForm
              content={t.enquiryForm}
              defaultAudience="employer"
              idPrefix="employers-enquiry"
            />
          )}
        </div>
      </section>
    </PageShell>
  );
}
