# Cashmere Royale Cattery – Website

Einseitige Website (Next.js 16, React 19, TypeScript). Deutsch ist die Hauptsprache. Schriften: Cinzel (Überschriften, Navigation) und Cormorant Garamond (Text), lokal eingebunden.

## Lokal starten

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Produktions-Build
npm run build:preview  # statische Design-Vorschau in ./out (ohne Kontaktformular-Versand)
```

## Wo steht was?

| Datei | Inhalt |
| --- | --- |
| `src/config/site.ts` | Name, Kontaktdaten, Instagram, Impressum-Schalter, **Bereichs-Schalter** |
| `src/content/de.ts` | Alle Texte der Startseite |
| `src/content/cats.ts` | Katzen und Würfe (wird nur auf dem Server gelesen) |
| `src/content/legal.ts` | Impressum und Datenschutzerklärung |
| `public/images/` | Bilder (WebP). Das Logo nie verändern. |

## Kontaktdaten und Instagram eintragen

In `src/config/site.ts` unter `contact` die echte E-Mail-Adresse und die volle Instagram-URL eintragen.
Leere Werte (`""`) erscheinen nirgends.

## Impressum und Datenschutz

1. Echte Angaben in `src/content/legal.ts` eintragen (am besten mit einem Generator oder anwaltlich prüfen lassen).
2. In `src/config/site.ts` `legal.published` auf `true` setzen.
Erst dann gibt es `/impressum` und `/datenschutz`, die Links im Footer und im Formular erscheinen automatisch.
**Vor dem Livegang in Deutschland Pflicht.**

## Kontaktformular aktivieren

Das Formular sendet über [Resend](https://resend.com). In der Hosting-Oberfläche (z. B. Vercel → Settings → Environment Variables) setzen:

- `RESEND_API_KEY` – API-Schlüssel von Resend
- `CONTACT_TO` – Adresse, an die Anfragen gehen
- `CONTACT_FROM` – Absender auf einer bei Resend bestätigten Domain
- `NEXT_PUBLIC_SITE_URL` – die echte Adresse der Seite, z. B. `https://www.cashmere-royale.de`

Ohne diese Werte zeigt das Formular „Das Kontaktformular ist in Kürze verfügbar.“ und speichert nichts.

## Eine Katze hinzufügen

In `src/content/cats.ts` einen Eintrag in `cats` ergänzen:

```ts
{
  id: "noura",            // wird zur Adresse /katzen/noura
  name: "Noura",
  role: "queen",          // "king" | "queen" | "kitten"
  published: true,        // erst bei true öffentlich
  breed: "British Longhair",
  color: "Golden",
  description: "…",
  images: [{ src: "/images/noura-1.webp", alt: "Noura im Profil", width: 1200, height: 1500 }],
}
```

Alle Felder außer `id`, `name`, `role` und `published` sind optional. Leere Felder werden nicht angezeigt.
Gesundheitstests erscheinen nur mit `verified: true`. Bilder kommen nach `public/images/`.

Für Kitten zusätzlich `kittenStatus: "available" | "reserved" | "staying"` und optional `litterId`.
Würfe stehen in `litters` (`status: "planned" | "born"`).

## Bereiche einschalten

In `src/config/site.ts` unter `features` den gewünschten Schalter auf `true` setzen:

| Schalter | Bereich |
| --- | --- |
| `showCats`, `showKings`, `showQueens` | „Our Cats“ mit Katern und Katzen |
| `showCatProfiles` | eigene Profilseiten `/katzen/<id>` |
| `showKittens`, `showAvailableKittens` | „Kittens“ / verfügbare Kitten |
| `showPlannedLitters`, `showPreviousLitters` | geplante / bisherige Würfe |
| `showGallery` | Galerie |

Ein eingeschalteter Bereich erscheint erst, wenn er veröffentlichte Inhalte hat (`published: true`).
Navigation, Sitemap und Adressen passen sich automatisch an. Ausgeschaltete Bereiche sind weder sichtbar
noch per URL erreichbar und landen auch nicht im ausgelieferten Code.

Hinweis: `showGallery` ist als Schalter vorbereitet; die Galerie-Sektion selbst wird gebaut, sobald es Bilder dafür gibt. Bis dahin bewirkt der Schalter nichts.

## Sprachen (DE / EN)

Deutsch steht unter `/`, Englisch unter `/en`. Die Texte liegen in `src/content/de.ts` und `src/content/en.ts`
(gleiche Struktur). Der Umschalter DE / EN oben rechts erscheint automatisch für alle Sprachen in `site.locales`.

## WCF-Registrierung

In `src/config/site.ts` unter `registration`: `wcf: true` (erst nach bestätigter Registrierung!) zeigt „Registrierte Zucht · World Cat Federation (WCF)“
in „The Cattery“ und im Footer. Optional `club` (WCF-Mitgliedsverein) und `number` (Registriernummer) eintragen.
