import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { getContent } from "@/content";
import { buildWhatsAppUrl, company } from "@/lib/company";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site-config";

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
    pathWithoutLang: "contact",
    title: t.contact.metaTitle,
    description: t.contact.metaDescription,
  });
}

export default async function ContactPage({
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
  const employerWaUrl = buildWhatsAppUrl(t.whatsappMessages.employer);
  const jobSeekerWaUrl = buildWhatsAppUrl(t.whatsappMessages.jobSeeker);

  return (
    <PageShell
      lang={locale}
      activeNav="contact"
      switchLangHref={`/${otherLang}/contact/`}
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
            <h1>{t.contact.h1}</h1>
            <p className="page-banner-lead">{t.contact.intro}</p>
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
              <a
                href={employerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                {t.cta.employers}
              </a>
              <a
                href={jobSeekerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                {t.cta.jobseekers}
              </a>
            </div>
          </div>

          <div className="page-banner-art">
            <img
              src="/images/generated/gen-contact.webp"
              alt=""
              width={1152}
              height={864}
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <EnquiryForm
            content={t.enquiryForm}
            defaultAudience="employer"
            idPrefix="contact-enquiry"
          />

          <aside className="card card-accent">
            <h2 style={{ marginTop: 0 }}>{t.contact.headOfficeHeading}</h2>
            <p style={{ margin: 0 }}>{company.address.fullLine}</p>
            <p style={{ margin: 0 }}>
              <a href={company.officePhoneHref}>{t.contact.officePhoneLine}</a>
            </p>
            {company.email ? (
              <p style={{ margin: 0 }}>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            ) : null}
            <div className="btn-group" style={{ marginTop: "0.5rem" }}>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.office.mapsLinkLabel}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
