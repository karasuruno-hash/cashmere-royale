import { site } from "@/config/site";
import { navigation } from "@/config/navigation";
import { getDictionary, homePath, type Locale } from "@/content";
import { Header } from "./Header";
import { Logo } from "./Logo";
import { Hero, Cattery, Breed, ImageBand, Philosophy, Portrait } from "./Sections";
import { FutureSections } from "./future/FutureSections";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";
import { HtmlLang } from "./HtmlLang";
import { PedigreeSection } from "./Pedigree";
import { catById } from "@/content/cats";

/** The one-page site, rendered once per language. */
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const dion = site.features.showDionPedigree ? catById("dion") : undefined;
  const languages = site.locales.map((code) => ({ code, href: homePath[code], current: code === locale }));
  return (
    <>
      {locale !== site.defaultLocale && <HtmlLang lang={locale} />}
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>
      <Header items={navigation(t.nav.items)} labels={t.nav} ui={t.ui} languages={languages} logo={<Logo />} heroLogo />
      <main id="main">
        <Hero t={t.hero} />
        <Cattery t={t.cattery} ui={t.ui} />
        <Breed t={t.breed} />
        <ImageBand alt={t.philosophy.imageAlt} />
        <Philosophy t={t.philosophy} />
        <Portrait t={t.portrait} />
        {dion && <PedigreeSection cat={dion} t={t.pedigree} />}
        <FutureSections />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} ui={t.ui} />
      <Reveal />
    </>
  );
}
