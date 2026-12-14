import "server-only";
import { site } from "./site";
import { publishedCats, publishedLitters } from "@/content/cats";
import type { Dictionary } from "@/content/de";

/**
 * Main navigation. A future section only adds its link when it is switched on
 * in site.ts AND has published content, so no link ever points to an empty area.
 */
export function navigation(l: Dictionary["nav"]["items"]) {
  const f = site.features;
  const items: { label: string; href: string }[] = [
    { label: l.home, href: "#home" },
    { label: l.cattery, href: "#cattery" },
    { label: l.breed, href: "#breed" },
  ];
  const cats =
    ((f.showCats || f.showKings) && publishedCats("king").length > 0) ||
    ((f.showCats || f.showQueens) && publishedCats("queen").length > 0);
  const kittens =
    ((f.showKittens || f.showAvailableKittens) && publishedCats("kitten").length > 0) ||
    (f.showPlannedLitters && publishedLitters("planned").length > 0) ||
    (f.showPreviousLitters && publishedLitters("born").length > 0);
  if (cats) items.push({ label: l.cats, href: "#cats" });
  if (kittens) items.push({ label: l.kittens, href: "#kittens" });
  items.push({ label: l.contact, href: "#contact" });
  return items;
}
