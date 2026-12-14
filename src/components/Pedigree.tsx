import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/de";
import type { Ancestor, Cat } from "@/content/cats";

/** Fine gold crown for titled champions in the pedigree. */
function Crown() {
  return (
    <svg className="ped__crown" viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
      <path d="M2.5 13.2 1.2 4.6l5.6 4L12 1.6l5.2 7 5.6-4-1.3 8.6Z" />
      <path d="M3 15.1h18" />
      <circle cx="1.2" cy="4.2" r="1.05" />
      <circle cx="12" cy="1.3" r="1.05" />
      <circle cx="22.8" cy="4.2" r="1.05" />
    </svg>
  );
}

function Entry({ a, role }: { a: Ancestor | null; role?: string }) {
  return (
    <div className="ped__entry">
      {role && <span className="ped__role">{role}</span>}
      {a ? (
        <>
          {a.title && (
            <span className="ped__champion">
              <Crown />
              <span className="ped__champion-label">{a.title}</span>
            </span>
          )}
          <span className="ped__name">
            {a.name}
          </span>
          {a.ems && <span className="ped__ems">{a.ems}</span>}
        </>
      ) : (
        <span className="ped__ems">—</span>
      )}
    </div>
  );
}

/** Three-generation pedigree, laid out as a tree from left (cat) to right (ancestors). */
export function PedigreeSection({ cat, t }: { cat: Cat; t: Dictionary["pedigree"] }) {
  if (!cat.pedigree) return null;
  const [parents, grand, great] = cat.pedigree;
  return (
    <section className="pedigree-section" aria-labelledby="pedigree-title">
      <div className="wrap">
        <header className="pedigree-section__head" data-reveal>
          <p className="eyebrow eyebrow--gold">{t.label}</p>
          <h2 id="pedigree-title" className="display">
            {t.title}
          </h2>
          <p className="pedigree-section__intro">{t.intro}</p>
        </header>
        <p className="ped__swipe">{t.swipe}</p>
        <div className="ped__scroll" tabIndex={0} aria-label={t.title} data-stage>
          <div className="ped">
            {t.heads.map((h, i) => (
              <span key={h} className="ped__head" style={{ gridColumn: i + 1 }}>
                {h}
              </span>
            ))}
            <div className="ped__cell ped__cell--self" style={{ gridColumn: 1, gridRow: "2 / span 8" }}>
              <span className="ped__self">{cat.name}</span>
              {(cat.breed || cat.color) && (
                <span className="ped__ems">{[cat.breed, cat.color].filter(Boolean).join(" · ")}</span>
              )}
            </div>
            {parents.map((a, i) => (
              <div key={`p${i}`} className="ped__cell" style={{ gridColumn: 2, gridRow: `${2 + i * 4} / span 4`, "--g": 1 } as CSSProperties}>
                <Entry a={a} role={i === 0 ? t.sire : t.dam} />
              </div>
            ))}
            {grand.map((a, i) => (
              <div key={`g${i}`} className="ped__cell" style={{ gridColumn: 3, gridRow: `${2 + i * 2} / span 2`, "--g": 2 } as CSSProperties}>
                <Entry a={a} />
              </div>
            ))}
            {great.map((a, i) => (
              <div key={`gg${i}`} className="ped__cell ped__cell--small" style={{ gridColumn: 4, gridRow: `${2 + i} / span 1`, "--g": 3 } as CSSProperties}>
                <Entry a={a} />
              </div>
            ))}
          </div>
        </div>
        <p className="pedigree-section__note">{t.note}</p>
      </div>
    </section>
  );
}
