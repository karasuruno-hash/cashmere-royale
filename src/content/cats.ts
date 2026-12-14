import "server-only";

/**
 * Cat records. This file is only read on the server at build time.
 * Nothing here reaches the visitor's browser unless a section is switched on
 * in src/config/site.ts AND the record has `published: true`.
 *
 * Every field except id, name and role is optional. Empty fields are hidden.
 * Do not store private data here (chip numbers, registration numbers,
 * addresses, purchase prices): this repository becomes the website.
 */

export type CatRole = "king" | "queen" | "kitten";

export type Ancestor = { name: string; title?: string; ems?: string };

export type HealthTest = {
  test: string; // e.g. "HCM (Herzultraschall)"
  result: string; // as stated on the report
  date?: string; // YYYY-MM-DD
  verified: boolean; // only verified results are ever shown
};

export type Cat = {
  id: string; // used in the URL: /katzen/<id>
  name: string;
  role: CatRole;
  published: boolean;
  sex?: "male" | "female";
  breed?: string;
  color?: string;
  ems?: string;
  birthDate?: string; // YYYY-MM-DD
  description?: string;
  images?: { src: string; alt: string; width: number; height: number }[];
  /** Four generations: [parents(2), grandparents(4), great-grandparents(8)] */
  pedigree?: [(Ancestor | null)[], (Ancestor | null)[], (Ancestor | null)[]];
  healthTests?: HealthTest[];
  showResults?: { show: string; result: string; date?: string }[];
  kittenStatus?: "available" | "reserved" | "staying";
  litterId?: string;
};

export type Litter = {
  id: string;
  status: "planned" | "born";
  published: boolean;
  title: string; // e.g. "Frühjahr 2027"
  description?: string;
  parents?: { dam?: string; sire?: string };
};

export const cats: Cat[] = [
  {
    id: "dion",
    name: "Dion",
    role: "king",
    published: false,
    sex: "male",
    breed: "British Longhair",
    color: "Golden",
    // Three generations as recorded in the pedigree. Names, titles and colours only.
    pedigree: [
      [
        { name: "Golden Legend's Troy", title: "GICH", ems: "BLH ny 12" },
        { name: "Gloria Starlord", ems: "BLH ay 12" },
      ],
      [
        { name: "Golden Legend's Valley", ems: "BLH by 12" },
        { name: "Cremona Saymur", ems: "BLH ny 11" },
        { name: "Beloved Starlord", ems: "BLH ny 12" },
        { name: "Holly Starlord", ems: "BLH ny 12" },
      ],
      [
        { name: "Winnetou iz Doma Mironovoy", ems: "BLH by 11" },
        { name: "Galeksy's Blue Golden Xilaya", ems: "BLH ay 11" },
        { name: "Oscar Saymur", ems: "BLH ny 12" },
        { name: "Cat's Style Barby", ems: "BRI ny 25" },
        { name: "Golden Legend's Xander", ems: "BRI ny 12" },
        { name: "Barbie Starlord", ems: "BRI ny 25" },
        { name: "Tizian from Raven City", ems: "BRI ny 12" },
        { name: "Iriska Starlord", ems: "BRI ny 12" },
      ],
    ],
  },
  // Example for a future cat. Copy, fill in, set published: true.
  // {
  //   id: "noura",
  //   name: "Noura",
  //   role: "queen",
  //   published: false,
  //   breed: "British Longhair",
  // },
];

export const litters: Litter[] = [];

/** A cat by id, regardless of `published` (used for sections shown on the home page). */
export const catById = (id: string) => cats.find((c) => c.id === id);

export const publishedCats = (role?: CatRole) =>
  cats.filter((c) => c.published && (!role || c.role === role));

export const publishedLitters = (status?: Litter["status"]) =>
  litters.filter((l) => l.published && (!status || l.status === status));
