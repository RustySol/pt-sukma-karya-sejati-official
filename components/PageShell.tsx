import Link from "next/link";
import type { ReactNode } from "react";
import { getContent } from "@/content";
import { buildWhatsAppUrl, company } from "@/lib/company";
import type { Locale } from "@/lib/site-config";
import { WhatsAppIcon } from "./Icons";

export type NavSection =
  | "home"
  | "employers"
  | "jobseekers"
  | "about"
  | "office"
  | "articles"
  | "contact";

interface PageShellProps {
  lang: Locale;
  activeNav: NavSection;
  switchLangHref: string;
  children: ReactNode;
}

export function PageShell({
  lang,
  activeNav,
  switchLangHref,
  children,
}: PageShellProps) {
  const t = getContent(lang);
  const currentYear = new Date().getFullYear();
  const generalWaUrl = buildWhatsAppUrl(t.whatsappMessages.general);

  const navItems: { key: NavSection; label: string; href: string }[] = [
    { key: "home", label: t.nav.home, href: `/${lang}/` },
    { key: "employers", label: t.nav.employers, href: `/${lang}/employers/` },
    {
      key: "jobseekers",
      label: t.nav.jobseekers,
      href: `/${lang}/job-seekers/`,
    },
    { key: "about", label: t.nav.about, href: `/${lang}/about/` },
    { key: "office", label: t.nav.offices, href: `/${lang}/office/` },
    { key: "articles", label: t.nav.articles, href: `/${lang}/articles/` },
    { key: "contact", label: t.nav.contact, href: `/${lang}/contact/` },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>

      <header className="site-header">
        <div className="container header-top">
          <Link href={`/${lang}/`} className="brand-link">
            <img
              src="/logo/sukma-logo.svg"
              alt={t.alt.logo}
              width={38}
              height={38}
              className="brand-logo"
            />
            <span className="brand-name">{company.name}</span>
          </Link>

          <div className="header-actions">
            <Link
              href={switchLangHref}
              className="lang-switch"
              hrefLang={lang === "en" ? "id" : "en"}
            >
              {t.nav.language}
            </Link>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <WhatsAppIcon size={16} />
              <span>{t.cta.whatsapp}</span>
            </a>
          </div>

          <div className="mobile-controls">
            <Link
              href={switchLangHref}
              className="lang-switch lang-switch-compact"
              hrefLang={lang === "en" ? "id" : "en"}
            >
              {lang === "en" ? "ID" : "EN"}
            </Link>
            <details className="mobile-menu">
              <summary>{t.nav.menu}</summary>
              <div className="mobile-menu-panel">
                <nav
                  aria-label={
                    lang === "id" ? "Navigasi seluler" : "Mobile navigation"
                  }
                >
                  <ul className="mobile-nav-list">
                    {navItems.map((item) => (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          className="nav-link"
                          aria-current={
                            activeNav === item.key ? "page" : undefined
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mobile-menu-footer">
                  <Link
                    href={switchLangHref}
                    className="lang-switch"
                    hrefLang={lang === "en" ? "id" : "en"}
                  >
                    {t.nav.language}
                  </Link>
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <WhatsAppIcon size={17} />
                    <span>{t.cta.whatsapp}</span>
                  </a>
                </div>
              </div>
            </details>
          </div>
        </div>

        <div className="desktop-nav-bar">
          <nav
            className="container desktop-nav"
            aria-label={lang === "id" ? "Navigasi utama" : "Main navigation"}
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="nav-link"
                aria-current={activeNav === item.key ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <img
                  src="/logo/sukma-logo.svg"
                  alt={t.alt.logo}
                  width={36}
                  height={36}
                />
                <span className="footer-brand-name">{company.name}</span>
              </div>
              <p className="footer-text">{t.footer.licence}</p>
              <p className="footer-text">
                <a
                  href={company.siskop2miProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.footer.check}
                </a>
              </p>
            </div>

            <div>
              <h2 className="footer-heading">{t.footer.headOfficeLabel}</h2>
              <p className="footer-text">{company.address.fullLine}</p>
              <p className="footer-text">
                {t.footer.officePhoneLabel}:{" "}
                <a href={company.officePhoneHref}>{company.officePhone}</a>
              </p>
              {company.email ? (
                <p className="footer-text">
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </p>
              ) : null}
              <p className="footer-text footer-cta">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm"
                >
                  <WhatsAppIcon size={16} />
                  <span>{t.cta.whatsapp}</span>
                </a>
              </p>
            </div>

            <div>
              <h2 className="footer-heading">{t.nav.menu}</h2>
              <ul className="footer-nav">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.rights.replace("{year}", String(currentYear))}</span>
            <Link
              href={switchLangHref}
              hrefLang={lang === "en" ? "id" : "en"}
            >
              {t.nav.language}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
