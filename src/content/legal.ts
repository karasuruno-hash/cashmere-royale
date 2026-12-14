/**
 * Impressum and Datenschutz.
 * Fill in ONLY real, verified data (ideally checked by a legal generator or
 * lawyer), then set `legal.published = true` in src/config/site.ts.
 * Until then both pages answer with 404 and are not linked anywhere.
 */
export const legal = {
  imprint: {
    title: "Impressum",
    // Content as provided by the owner (reviewed with their lawyer).
    sections: [
      {
        heading: "Cashmere Royale",
        text: "British Shorthair & Longhair Cattery\nThe Art of Feline Living",
      },
      {
        heading: "Kontakt",
        text: "E-Mail: hello@cashmereroyale.com\nWebsite: www.cashmereroyale.com\nInstagram: @cashmereroyale",
      },
      {
        heading: "Standort",
        text: "Deutschland",
      },
      {
        heading: "Urheberrecht",
        text: "Alle Inhalte, Fotografien, Grafiken und Markenelemente sind urheberrechtlich geschützt. Eine Vervielfältigung, Verbreitung oder gewerbliche Nutzung ist ohne ausdrückliche Erlaubnis des jeweiligen Rechteinhabers nicht gestattet, soweit das Gesetz sie nicht ausdrücklich erlaubt.\n\n© 2026 Cashmere Royale. Alle Rechte vorbehalten.",
      },
    ] as { heading: string; text: string }[],
  },
  privacy: {
    title: "Datenschutzerklärung",
    sections: [
      {
        heading: "Verantwortlich",
        text: "Cashmere Royale\nE-Mail: hello@cashmereroyale.com",
      },
      {
        heading: "Allgemeines",
        text: "Der Schutz Ihrer Daten ist uns wichtig. Diese Webseite verwendet keine Cookies, keine Analyse- oder Tracking-Werkzeuge und keine Werbung. Schriften und Bilder werden direkt von unserem eigenen Server geladen, es werden dafür keine Drittanbieter wie Google Fonts eingebunden.",
      },
      {
        heading: "Hosting und Server-Logfiles",
        text: "Die Webseite wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim Aufruf der Seite werden technisch notwendige Daten verarbeitet (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp), um die Seite sicher und stabil auszuliefern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Vercel ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich gelten die EU-Standardvertragsklauseln.",
      },
      {
        heading: "Kontakt per E-Mail und Kontaktformular",
        text: "Wenn Sie uns per E-Mail oder über das Kontaktformular schreiben, verarbeiten wir Ihre Angaben (Name, E-Mail-Adresse, Nachricht) ausschließlich, um Ihre Anfrage zu beantworten. Nachrichten aus dem Formular werden über den E-Mail-Dienst Resend (Resend, Inc., USA) an uns zugestellt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. f DSGVO. Ihre Daten werden gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.",
      },
      {
        heading: "Instagram",
        text: "Auf unser Instagram-Profil verweisen wir nur mit einem einfachen Link. Erst wenn Sie ihn anklicken, gelangen Sie zu Instagram (Meta Platforms Ireland Ltd.); dort gelten deren Datenschutzbestimmungen.",
      },
      {
        heading: "Ihre Rechte",
        text: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten, auf Datenübertragbarkeit sowie auf Widerspruch gegen die Verarbeitung (Art. 15–21 DSGVO). Wenden Sie sich dazu einfach an hello@cashmereroyale.com. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren.",
      },
    ] as { heading: string; text: string }[],
  },
};
