import { site } from "@/config/site";
import { navigation } from "@/config/navigation";
import { getDictionary } from "@/content";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  const t = getDictionary(site.defaultLocale);
  return (
    <>
      <Header items={navigation(t.nav.items).map((i) => ({ ...i, href: `/${i.href}` }))} labels={t.nav} ui={t.ui} logo={<Logo />} />
      <main className="page wrap page--narrow">
        <h1 className="display">Diese Seite gibt es nicht.</h1>
        <p>
          <a className="button button--outline" href="/">
            Zur Startseite
          </a>
        </p>
      </main>
      <Footer t={t.footer} ui={t.ui} />
    </>
  );
}
