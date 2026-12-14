import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { en } from "@/content/en";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: { canonical: "/en", languages: { de: "/", en: "/en" } },
  openGraph: { locale: "en_GB", title: en.meta.title, description: en.meta.description },
};

export default function HomeEn() {
  return <HomePage locale="en" />;
}
