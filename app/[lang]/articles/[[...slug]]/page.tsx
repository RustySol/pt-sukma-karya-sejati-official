import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { getContent } from "@/content";
import {
  formatArticleDate,
  getArticleLanguages,
  getPublishedArticle,
  getPublishedArticles,
} from "@/lib/articles";
import { buildWhatsAppUrl } from "@/lib/company";
import { buildPageMetadata, getArticleJsonLd } from "@/lib/seo";
import { isLocale, LOCALES, type Locale } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { lang: Locale; slug: string[] }[] = [];

  for (const lang of LOCALES) {
    params.push({ lang, slug: [] });
    const articles = getPublishedArticles(lang);
    for (const article of articles) {
      params.push({ lang, slug: [article.slug] });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const t = getContent(lang);

  if (!slug || slug.length === 0) {
    return buildPageMetadata({
      lang,
      pathWithoutLang: "articles",
      title: t.articles.metaTitle,
      description: t.articles.metaDescription,
    });
  }

  if (slug.length !== 1) return {};

  const article = getPublishedArticle(lang, slug[0]);
  if (!article) return {};

  const availableLanguages = getArticleLanguages(article.slug);

  return buildPageMetadata({
    lang,
    pathWithoutLang: `articles/${article.slug}`,
    title: `${article.title} | ${t.siteName}`,
    description: article.description,
    imagePath: article.cover,
    availableLanguages,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updated || article.date,
  });
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const otherLang: Locale = locale === "en" ? "id" : "en";
  const t = getContent(locale);
  const generalWaUrl = buildWhatsAppUrl(t.whatsappMessages.general);

  // Articles index (/en/articles/, /id/articles/)
  if (!slug || slug.length === 0) {
    const articles = getPublishedArticles(locale);

    return (
      <PageShell
        lang={locale}
        activeNav="articles"
        switchLangHref={`/${otherLang}/articles/`}
      >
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
              <h1>{t.articles.h1}</h1>
              <p className="page-banner-lead">{t.articles.intro}</p>
            </div>
            <div className="page-banner-art">
              <img
                src="/images/generated/gen-articles.webp"
                alt=""
                width={1280}
                height={720}
                loading="eager"
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {articles.length === 0 ? (
              <div className="info-panel">
                <p className="prose-text" style={{ marginTop: 0 }}>
                  {t.articles.emptyState}
                </p>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon />
                  <span>{t.cta.whatsapp}</span>
                </a>
              </div>
            ) : (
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
                      <h2>
                        <Link href={`/${locale}/articles/${article.slug}/`}>
                          {article.title}
                        </Link>
                      </h2>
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
            )}
          </div>
        </section>
      </PageShell>
    );
  }

  // Single article (/en/articles/<slug>/, /id/articles/<slug>/)
  if (slug.length !== 1) {
    notFound();
  }

  const article = getPublishedArticle(locale, slug[0]);
  if (!article) {
    notFound();
  }

  const availableLanguages = getArticleLanguages(article.slug);
  const switchLangHref = availableLanguages.includes(otherLang)
    ? `/${otherLang}/articles/${article.slug}/`
    : `/${otherLang}/articles/`;

  const articleWaUrl = buildWhatsAppUrl(
    t.whatsappMessages.articleTemplate.replace("{title}", article.title),
  );

  return (
    <PageShell
      lang={locale}
      activeNav="articles"
      switchLangHref={switchLangHref}
    >
      <JsonLd
        data={getArticleJsonLd({
          title: article.title,
          description: article.description,
          date: article.date,
          updated: article.updated,
          cover: article.cover,
          lang: locale,
          slug: article.slug,
        })}
      />

      <article className="section">
        <div className="container">
          <p style={{ marginTop: 0 }}>
            <Link href={`/${locale}/articles/`}>
              ← {t.articles.backToArticles}
            </Link>
          </p>

          <header className="section-header">
            <h1 style={{ marginTop: "0.5rem", marginBottom: "0.75rem" }}>
              {article.title}
            </h1>
            <div className="article-meta">
              <span>
                {t.articles.publishedLabel}:{" "}
                <time dateTime={article.date}>
                  {formatArticleDate(article.date, locale)}
                </time>
              </span>
              {article.updated ? (
                <span>
                  {t.articles.updatedLabel}:{" "}
                  <time dateTime={article.updated}>
                    {formatArticleDate(article.updated, locale)}
                  </time>
                </span>
              ) : null}
            </div>
          </header>

          {article.cover ? (
            <figure style={{ margin: "0 0 2rem", maxWidth: "820px" }}>
              <img
                src={article.cover}
                alt={article.coverAlt ?? ""}
                loading="eager"
                style={{ borderRadius: "12px", width: "100%" }}
              />
            </figure>
          ) : null}

          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          <div className="info-panel" style={{ marginTop: "2.5rem" }}>
            <p className="prose-text" style={{ marginTop: 0 }}>
              {t.articles.endCta}
            </p>
            <a
              href={articleWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon />
              <span>{t.cta.whatsapp}</span>
            </a>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
