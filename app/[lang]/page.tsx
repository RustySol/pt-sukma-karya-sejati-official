import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountryChips } from "@/components/CountryChips";
import { SectorIcon, SwirlDivider, WhatsAppIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { ResponsivePhoto } from "@/components/ResponsivePhoto";
import { getContent } from "@/content";
import { formatArticleDate, getPublishedArticles } from "@/lib/articles";
import { buildWhatsAppUrl, company } from "@/lib/company";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site-config";
import {
  GALLERY_PHOTO_KEYS,
  getTrainingPhoto,
  getTrainingPhotos,
  HEAD_OFFICE_PHOTO,
  HOME_SECTOR_CONSTRUCTION_KEYS,
  HOME_SECTOR_DOMESTIC_KEYS,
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
    pathWithoutLang: "",
    title: t.home.metaTitle,
    description: t.home.metaDescription,
  });
}

export default async function HomePage({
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
  const heroPhoto = getTrainingPhoto("caregiver-trainees-group");
  const domesticPhotos = getTrainingPhotos(HOME_SECTOR_DOMESTIC_KEYS);
  const constructionPhotos = getTrainingPhotos(HOME_SECTOR_CONSTRUCTION_KEYS);
  const galleryPhotos = getTrainingPhotos(GALLERY_PHOTO_KEYS);
  const articles = getPublishedArticles(locale).slice(0, 3);

  return (
    <PageShell
      lang={locale}
      activeNav="home"
      switchLangHref={`/${otherLang}/`}
    >
      {/* Hero */}
      <section className="hero">
        <img
          src="/images/generated/gen-hero-pattern.webp"
          alt=""
          width={1280}
          height={720}
          loading="eager"
          decoding="sync"
          className="hero-bg"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>{t.home.hero.h1}</h1>
            <p className="hero-sub">{t.home.hero.sub}</p>
            <div className="btn-group">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <WhatsAppIcon />
                <span>{t.cta.whatsapp}</span>
              </a>
              <Link
                href={`/${locale}/employers/`}
                className="btn btn-outline-light"
              >
                {t.nav.employers}
              </Link>
              <Link
                href={`/${locale}/job-seekers/`}
                className="btn btn-outline-light"
              >
                {t.nav.jobseekers}
              </Link>
            </div>
            <p className="hero-licence">
              <span>{t.home.hero.licenceLinePrefix}</span>
              <span aria-hidden="true">·</span>
              <span>{t.home.hero.licenceStatus}</span>
              <span aria-hidden="true">·</span>
              <a
                href={company.siskop2miProfile}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.footer.check}
              </a>
            </p>
          </div>

          {heroPhoto ? (
            <div className="hero-photo-frame">
              <ResponsivePhoto
                photo={heroPhoto}
                alt={t.alt.training[heroPhoto.key as TrainingPhotoKey]}
                sizes="(min-width: 900px) 42vw, 100vw"
                eager
              />
            </div>
          ) : (
            <div className="hero-brand-card" aria-hidden="true">
              <svg
                className="hero-brand-card-arcs"
                viewBox="0 0 400 320"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="160"
                  r="140"
                  stroke="#EDAF38"
                  strokeWidth="1.5"
                />
                <circle
                  cx="200"
                  cy="160"
                  r="105"
                  stroke="#FFDE59"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
              </svg>
              <div className="hero-brand-mark">
                <img
                  src="/logo/sukma-logo.svg"
                  alt=""
                  width={100}
                  height={100}
                  loading="eager"
                />
              </div>
              <p className="hero-brand-title">{company.name}</p>
              <p className="hero-brand-tagline">{company.tagline}</p>
            </div>
          )}
        </div>
      </section>

      {/* Two paths */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{t.home.twoPaths.heading}</h2>
          </div>
          <div className="grid-2">
            <article className="card card-accent">
              <h3>{t.home.twoPaths.employersTitle}</h3>
              <p>{t.home.twoPaths.employersBody}</p>
              <div className="card-actions">
                <Link
                  href={`/${locale}/employers/`}
                  className="btn btn-primary"
                >
                  {t.cta.employers}
                </Link>
              </div>
            </article>

            <article className="card card-accent-gold">
              <h3>{t.home.twoPaths.jobSeekersTitle}</h3>
              <p>{t.home.twoPaths.jobSeekersBody}</p>
              <div className="card-actions">
                <Link
                  href={`/${locale}/job-seekers/`}
                  className="btn btn-outline"
                >
                  {t.cta.jobseekers}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <SwirlDivider />

      {/* About (short) */}
      <section className="section section-subtle">
        <div className="container about-split">
          <div>
            <div className="section-header">
              <h2>{t.home.about.heading}</h2>
            </div>
            <div className="prose-text">
              <p>{t.home.about.body}</p>
            </div>
            <p className="about-more-action">
              <Link href={`/${locale}/about/`} className="btn btn-outline">
                {t.home.about.moreLink}
              </Link>
            </p>
          </div>

          <figure className="office-figure home-about-photo">
            <ResponsivePhoto
              photo={HEAD_OFFICE_PHOTO}
              alt={t.alt.headOffice}
              sizes="(min-width: 860px) 280px, 90vw"
            />
          </figure>
        </div>
      </section>

      {/* Sectors */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{t.home.sectors.heading}</h2>
            <p>{t.home.sectors.intro}</p>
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

          {domesticPhotos.length > 0 || constructionPhotos.length > 0 ? (
            <div className="sector-photos-row">
              {domesticPhotos.length > 0 ? (
                <div className="sector-photo-group">
                  <h3>{t.shared.sectors[0]}</h3>
                  <div className="photo-pair">
                    {domesticPhotos.map((photo) => (
                      <figure key={photo.key} className="photo-card">
                        <ResponsivePhoto
                          photo={photo}
                          alt={t.alt.training[photo.key as TrainingPhotoKey]}
                          sizes="(min-width: 720px) 22vw, 46vw"
                        />
                      </figure>
                    ))}
                  </div>
                </div>
              ) : null}

              {constructionPhotos.length > 0 ? (
                <div className="sector-photo-group">
                  <h3>{t.shared.sectors[2]}</h3>
                  <div className="photo-pair">
                    {constructionPhotos.map((photo) => (
                      <figure key={photo.key} className="photo-card">
                        <ResponsivePhoto
                          photo={photo}
                          alt={t.alt.training[photo.key as TrainingPhotoKey]}
                          sizes="(min-width: 720px) 22vw, 46vw"
                        />
                      </figure>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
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

      {/* Training in pictures (only when training photos are enabled and present) */}
      {galleryPhotos.length > 0 ? (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{t.home.trainingPictures.heading}</h2>
            </div>
            <div className="photo-grid">
              {galleryPhotos.map((photo) => (
                <figure key={photo.key} className="photo-card">
                  <ResponsivePhoto
                    photo={photo}
                    alt={t.alt.training[photo.key as TrainingPhotoKey]}
                    sizes="(min-width: 920px) 30vw, (min-width: 560px) 46vw, 100vw"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Articles teaser (only when at least one published article exists) */}
      {articles.length > 0 ? (
        <section className="section section-subtle">
          <div className="container">
            <div className="section-header">
              <h2>{t.home.articlesTeaser.heading}</h2>
            </div>
            <div className="grid-3">
              {articles.map((article) => (
                <article key={article.slug} className="article-card">
                  {article.cover ? (
                    <div className="article-card-cover">
                      <img
                        src={article.cover}
                        alt={article.coverAlt ?? ""}
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <div className="article-card-body">
                    <div className="article-meta">
                      <time dateTime={article.date}>
                        {formatArticleDate(article.date, locale)}
                      </time>
                    </div>
                    <h3>
                      <Link href={`/${locale}/articles/${article.slug}/`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p>{article.description}</p>
                    <div className="card-actions">
                      <Link href={`/${locale}/articles/${article.slug}/`}>
                        {t.articles.readArticle} →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing CTA band */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>{t.home.closingCta.heading}</h2>
            <p>{t.home.closingCta.text}</p>
          </div>
          <div className="btn-group">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              <WhatsAppIcon />
              <span>{t.cta.whatsapp}</span>
            </a>
            <a href={company.officePhoneHref} className="btn btn-outline-light">
              {t.shared.officePhoneLine}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
