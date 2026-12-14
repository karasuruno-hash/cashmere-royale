"use client";

import { useEffect, useState, type ReactNode } from "react";

type Item = { label: string; href: string };

/** The logo is passed in from the server, so no site config ships to the browser. */
export function Header({
  items,
  labels,
  logo,
  ui,
  languages = [],
  heroLogo = false,
}: {
  items: Item[];
  labels: { open: string; close: string };
  logo: ReactNode;
  ui: { mainNav: string; mainNavMore: string; mobileNav: string; home: string; language: string };
  /** Language links, e.g. [{ code: "de", href: "/", current: true }, …] */
  languages?: { code: string; href: string; current: boolean }[];
  /** On the home page the hero shows the large logo, so the header logo appears only after scrolling. */
  heroLogo?: boolean;
}) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const half = Math.ceil(items.length / 2);
  const left = items.slice(0, half);
  const right = items.slice(half);
  const link = (i: Item) => (
    <a key={i.href} href={i.href} onClick={() => setOpen(false)}>
      {i.label}
    </a>
  );

  return (
    <header className={`site-header${compact ? " is-compact" : ""}${heroLogo ? " has-hero-logo" : ""}`}>
      <div className="site-header__inner">
        <nav className="site-nav site-nav--left" aria-label={ui.mainNav}>
          {left.map(link)}
        </nav>
        <a href="#home" className="site-header__logo" aria-label={ui.home}>
          {logo}
        </a>
        <nav className="site-nav site-nav--right" aria-label={ui.mainNavMore}>
          {right.map(link)}
        </nav>
        {languages.length > 1 && (
          <nav className="lang-switch" aria-label={ui.language}>
            {languages.map((l) => (
              <a
                key={l.code}
                href={l.href}
                hrefLang={l.code}
                lang={l.code}
                aria-current={l.current ? "true" : undefined}
              >
                {l.code.toUpperCase()}
              </a>
            ))}
          </nav>
        )}
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? labels.close : labels.open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label={ui.mobileNav}>{items.map(link)}</nav>
      </div>
    </header>
  );
}
