/**
 * Central site configuration.
 * Everything that may change later (brand name, contact data, legal data,
 * visible sections) lives here, so the design never has to be touched.
 */

export const site = {
  brand: {
    name: "Cashmere Royale",
    suffix: "Cattery",
    fullName: "Cashmere Royale Cattery",
    breed: "British Longhair",
    focus: "Golden British Longhair",
    /** Logo: the original files stay untouched in public/images (logo-cashmere-royale*.png). */
    logo: {
      full: "/images/logo-cashmere-royale-red.webp", // Royal-Rot-Vorschau: Wappen in Royal-Rot, Schriftzug unverändert (Originaldatei unberührt)
      width: 1110,
      height: 710,
    },
  },

  /** Public URL of the live site, set in the hosting environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** German is the main language, English lives under /en. */
  locales: ["de", "en"] as const,
  defaultLocale: "de" as const,

  /**
   * Contact data. Leave a value empty ("") and it will not appear anywhere.
   * Never put invented data here.
   */
  contact: {
    email: "hello@cashmereroyale.com",
    instagram: "https://www.instagram.com/cashmereroyale/", // full URL, e.g. https://www.instagram.com/…
  },

  /**
   * Registration of the cattery. Shown in The Cattery and in the footer.
   * `club`: the WCF member club the cattery is registered with (optional).
   * `number`: registration number, only if it should be public (optional).
   */
  registration: {
    wcf: false, // set to true once the registration is confirmed
    club: "Deutsche Edelkatze",
    number: "",
  },

  /**
   * Legal data for the Impressum. The Impressum and Datenschutz pages and
   * their footer links only go live once `legal.published` is true and the
   * texts in src/content/legal.ts have been reviewed.
   */
  legal: {
    published: true,
  },

  /**
   * Feature switches for future sections. Everything set to false is not
   * rendered, not linked, not in the sitemap and not reachable by URL.
   */
  features: {
    showDionPedigree: true, // Dion's pedigree below the portrait
    showCats: false, // "Our Cats" overview with kings and queens
    showKings: false,
    showQueens: false,
    showCatProfiles: false, // individual profile pages under /katzen/<name>
    showKittens: false,
    showAvailableKittens: false,
    showPlannedLitters: false,
    showPreviousLitters: false,
    showGallery: false,
  },
} as const;

export type Features = typeof site.features;
