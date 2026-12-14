import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { navigation } from "@/config/navigation";
import { getDictionary } from "@/content";
import { publishedCats } from "@/content/cats";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { CatProfile } from "@/components/future/CatProfile";

/**
 * Individual cat profiles. While `showCatProfiles` is false no page is built
 * and every /katzen/... address answers with 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  if (!site.features.showCatProfiles) return [{ slug: "_" }]; // placeholder, always 404
  return publishedCats().map((c) => ({ slug: c.id }));
}

function find(slug: string) {
  if (!site.features.showCatProfiles) return undefined;
  return publishedCats().find((c) => c.id === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cat = find((await params).slug);
  return cat ? { title: `${cat.name} · ${site.brand.fullName}` } : { robots: { index: false } };
}

export default async function CatPage({ params }: { params: Promise<{ slug: string }> }) {
  const cat = find((await params).slug);
  if (!cat) notFound();
  const t = getDictionary(site.defaultLocale);
  return (
    <>
      <Header items={navigation(t.nav.items).map((i) => ({ ...i, href: `/${i.href}` }))} labels={t.nav} ui={t.ui} logo={<Logo />} />
      <main>
        <CatProfile cat={cat} />
      </main>
      <Footer t={t.footer} ui={t.ui} />
    </>
  );
}
