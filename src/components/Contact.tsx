import { site } from "@/config/site";
import type { Dictionary } from "@/content/de";
import { ContactForm } from "./ContactForm";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  const { email } = site.contact;
  return (
    <section id="contact" className="contact">
      <div className="wrap contact__grid">
        <div data-reveal>
          <h2 className="display">{t.title}</h2>
          <span className="rule" aria-hidden="true" />
          {t.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {email && (
            <p className="contact__direct">
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          )}
        </div>
        <div data-reveal>
          <ContactForm t={t.form} privacyHref={site.legal.published ? "/datenschutz" : undefined} />
        </div>
      </div>
    </section>
  );
}
