import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { publishedCats } from "@/content/cats";

export const dynamic = "force-static";

/** Lists only pages that are actually live. Switched-off areas never appear. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const languages = { de: `${base}/`, en: `${base}/en` };
  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${base}/en`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
  if (site.features.showCatProfiles) {
    for (const c of publishedCats()) pages.push({ url: `${base}/katzen/${c.id}`, priority: 0.6 });
  }
  if (site.legal.published) {
    pages.push({ url: `${base}/impressum`, priority: 0.1 }, { url: `${base}/datenschutz`, priority: 0.1 });
  }
  return pages;
}
