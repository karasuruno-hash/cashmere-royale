import type { Ancestor, Cat } from "@/content/cats";

const fmtDate = (d?: string) =>
  d ? new Date(`${d}T12:00:00`).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" }) : undefined;

/** Fact list: only filled fields are shown. */
function Facts({ cat }: { cat: Cat }) {
  const rows: [string, string | undefined][] = [
    ["Geschlecht", cat.sex === "male" ? "Kater" : cat.sex === "female" ? "Kätzin" : undefined],
    ["Rasse", cat.breed],
    ["Farbe", cat.color],
    ["EMS-Code", cat.ems],
    ["Geboren", fmtDate(cat.birthDate)],
  ];
  const shown = rows.filter(([, v]) => v);
  if (!shown.length) return null;
  return (
    <dl className="facts">
      {shown.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function AncestorName({ a }: { a: Ancestor | null }) {
  if (!a) return <span className="pedigree__empty">—</span>;
  return (
    <>
      <span className="pedigree__name">
        {a.title ? <em>{a.title} </em> : null}
        {a.name}
      </span>
      {a.ems ? <span className="pedigree__ems">{a.ems}</span> : null}
    </>
  );
}

export function Pedigree({ pedigree }: { pedigree: NonNullable<Cat["pedigree"]> }) {
  const heads = ["Eltern", "Großeltern", "Urgroßeltern"];
  return (
    <div className="pedigree">
      {pedigree.map((gen, i) => (
        <div className="pedigree__col" key={heads[i]}>
          <p className="eyebrow">{heads[i]}</p>
          {gen.map((a, j) => (
            <div className="pedigree__cell" key={j} style={{ flexGrow: 1 }}>
              <AncestorName a={a} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function CatProfile({ cat }: { cat: Cat }) {
  const tests = cat.healthTests?.filter((h) => h.verified) ?? [];
  return (
    <article className="cat-profile wrap">
      <header>
        <p className="eyebrow eyebrow--gold">{cat.breed}</p>
        <h1 className="display">{cat.name}</h1>
      </header>
      {cat.images?.[0] && (
        <img
          className="cat-profile__lead"
          src={cat.images[0].src}
          alt={cat.images[0].alt}
          width={cat.images[0].width}
          height={cat.images[0].height}
        />
      )}
      <Facts cat={cat} />
      {cat.description && <p className="cat-profile__text">{cat.description}</p>}
      {cat.images && cat.images.length > 1 && (
        <div className="cat-profile__gallery">
          {cat.images.slice(1).map((im) => (
            <img key={im.src} src={im.src} alt={im.alt} width={im.width} height={im.height} loading="lazy" />
          ))}
        </div>
      )}
      {cat.pedigree && <Pedigree pedigree={cat.pedigree} />}
      {tests.length > 0 && (
        <dl className="facts">
          {tests.map((h) => (
            <div key={h.test}>
              <dt>{h.test}</dt>
              <dd>
                {h.result}
                {h.date ? ` · ${fmtDate(h.date)}` : ""}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {cat.showResults && cat.showResults.length > 0 && (
        <dl className="facts">
          {cat.showResults.map((r) => (
            <div key={r.show + r.result}>
              <dt>{r.show}</dt>
              <dd>{r.result}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
