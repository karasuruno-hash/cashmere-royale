import { site } from "@/config/site";
import type { Dictionary } from "@/content/de";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { Registration } from "./Registration";

export function Footer({ t, ui }: { t: Dictionary["footer"]; ui: Dictionary["ui"] }) {
  const { instagram } = site.contact;
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <a href="#home" className="site-footer__logo" aria-label={ui.toTop}>
          <Logo />
        </a>
        <Registration label={ui.registered} className="registration--footer" />
        {instagram && (
          <a
            className="social-icon"
            href={instagram}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={ui.instagram}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="0.6" className="social-icon__dot" />
            </svg>
          </a>
        )}
        <nav className="site-footer__nav" aria-label="Footer">
          <a href="#contact">{t.contact}</a>
          {site.legal.published && <a href="/impressum">{t.imprint}</a>}
          {site.legal.published && <a href="/datenschutz">{t.privacy}</a>}
        </nav>
        <p className="site-footer__copy">
          © <Year /> {site.brand.fullName}
        </p>
      </div>
    </footer>
  );
}
