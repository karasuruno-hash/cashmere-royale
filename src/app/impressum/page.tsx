import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { navigation } from "@/config/navigation";
import { getDictionary } from "@/content";
import { legal } from "@/content/legal";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

const doc = legal.imprint;

export const metadata: Metadata = {
  title: `${doc.title} · ${site.brand.fullName}`,
  robots: { index: site.legal.published, follow: true },
};

export default function Page() {
  if (!site.legal.published || doc.sections.length === 0) notFound();
  const t = getDictionary(site.defaultLocale);
  return (
    <>
      <Header items={navigation(t.nav.items).map((i) => ({ ...i, href: `/${i.href}` }))} labels={t.nav} ui={t.ui} logo={<Logo />} />
      <main className="page wrap page--narrow">
        <h1 className="display">{doc.title}</h1>
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p style={{ whiteSpace: "pre-line" }}>{s.text}</p>
          </section>
        ))}
      </main>
      <Footer t={t.footer} ui={t.ui} />
    </>
  );
}
