import type { Dictionary } from "@/content/de";
import { Picture } from "./Picture";
import { Registration } from "./Registration";
import { Logo } from "./Logo";
import { site } from "@/config/site";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  const highlights = t.highlights;
  return (
    <section id="home" className="hero">
      <div className="hero__image">
        <Picture
          name="dion-walnut-navy"
          widths={[683, 1366]}
          width={1366}
          height={1152}
          sizes="(max-width: 899px) 100vw, 62vw"
          alt={t.imageAlt}
          priority
        />
      </div>
      <div className="hero__text">
        <h1 className="visually-hidden">{t.title}</h1>
        <div className="hero-logo">
          <Logo />
          <span className="hero-logo__shine" aria-hidden="true" />
        </div>
        <p className="hero__tagline">{t.tagline}</p>
        <ul className="hero__highlights">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <a className="hero__cta" href="#cattery">
          {t.cta}
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export function Cattery({ t, ui }: { t: Dictionary["cattery"]; ui: Dictionary["ui"] }) {
  return (
    <section id="cattery" className="cattery">
      <div className="cattery__grid">
        <div className="cattery__image" data-reveal>
          <div className="parallax" data-parallax="0.07">
          <Picture
            name="cattery-dion"
            widths={[768, 1536]}
            width={1536}
            height={1024}
            sizes="(max-width: 899px) 100vw, 50vw"
            alt={t.imageAlt}
          />
          </div>
        </div>
        <div className="cattery__text" data-reveal="right">
          <p className="eyebrow">{t.label}</p>
          <h2 className="display">{t.title}</h2>
          <span className="rule" aria-hidden="true" />
          {t.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Registration label={ui.registered} />
        </div>
      </div>
    </section>
  );
}

export function Breed({ t }: { t: Dictionary["breed"] }) {
  return (
    <section id="breed" className="breed">
      <div className="wrap breed__body">
        <header className="breed__head" data-reveal>
          <p className="eyebrow eyebrow--gold">{t.label}</p>
          <h2 className="breed__title">{t.title}</h2>
          <p className="breed__lead">{t.lead}</p>
        </header>
        <ul className="traits">
          {t.traits.map((trait, i) => (
            <li key={trait.title} data-reveal style={{ transitionDelay: `${(i % 2) * 120 + Math.floor(i / 2) * 60}ms` }}>
              <h3>{trait.title}</h3>
              <p>{trait.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Wide photo between two sections, softly fading into both. */
export function ImageBand({ alt }: { alt: string }) {
  return (
    <div className="image-band" data-reveal>
      <div className="parallax" data-parallax="0.1">
      <Picture
        name="kittens-basket"
        widths={[768, 1536]}
        width={1536}
        height={1024}
        sizes="100vw"
        alt={alt}
      />
      </div>
    </div>
  );
}

export function Philosophy({ t }: { t: Dictionary["philosophy"] }) {
  return (
    <section className="philosophy" aria-labelledby="philosophy-title">
      <div className="wrap">
        <h2 id="philosophy-title" className="display display--center" data-reveal>
          {t.title}
        </h2>
        <ol className="values">
          {t.values.map((v) => (
            <li key={v.number} data-reveal>
              <span className="values__number">{v.number}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Portrait({ t }: { t: Dictionary["portrait"] }) {
  return (
    <section className="portrait" aria-label={t.name} data-stage>
      <figure className="portrait__image">
        <Picture
          name="dion-seated"
          widths={[768, 1365]}
          width={1365}
          height={1152}
          sizes="(max-width: 899px) 100vw, 50vw"
          alt={t.alts.main}
        />
      </figure>
      <div className="portrait__text">
        <div className="portrait-logo">
          <Logo />
        </div>
        <span className="rule rule--center" aria-hidden="true" />
        <p className="portrait__name">{t.name}</p>
        <p className="portrait__lines">
          {t.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
