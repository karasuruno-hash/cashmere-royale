import { site } from "@/config/site";
import { publishedCats, publishedLitters, type Cat } from "@/content/cats";

/**
 * Sections that stay switched off until enabled in src/config/site.ts.
 * Each one also hides itself when it has nothing published to show,
 * so a switched-on section can never appear empty.
 */

function CatCard({ cat }: { cat: Cat }) {
  const img = cat.images?.[0];
  const inner = (
    <>
      {img && <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" />}
      <span className="cat-card__name">{cat.name}</span>
      {(cat.breed || cat.color) && (
        <span className="cat-card__meta">{[cat.breed, cat.color].filter(Boolean).join(" · ")}</span>
      )}
    </>
  );
  return site.features.showCatProfiles ? (
    <a className="cat-card" href={`/katzen/${cat.id}`}>
      {inner}
    </a>
  ) : (
    <div className="cat-card">{inner}</div>
  );
}

function CatGroup({ title, cats }: { title: string; cats: Cat[] }) {
  if (!cats.length) return null;
  return (
    <div className="cat-group">
      <h3 className="eyebrow">{title}</h3>
      <div className="cat-grid">
        {cats.map((c) => (
          <CatCard key={c.id} cat={c} />
        ))}
      </div>
    </div>
  );
}

export function FutureSections() {
  const f = site.features;
  const kings = f.showCats || f.showKings ? publishedCats("king") : [];
  const queens = f.showCats || f.showQueens ? publishedCats("queen") : [];
  const kittens = f.showKittens || f.showAvailableKittens ? publishedCats("kitten") : [];
  const available = f.showAvailableKittens ? kittens.filter((k) => k.kittenStatus === "available") : kittens;
  const planned = f.showPlannedLitters ? publishedLitters("planned") : [];
  const previous = f.showPreviousLitters ? publishedLitters("born") : [];

  return (
    <>
      {(kings.length > 0 || queens.length > 0) && (
        <section id="cats" className="future wrap">
          <h2 className="display">Our Cats</h2>
          <CatGroup title="Our Kings" cats={kings} />
          <CatGroup title="Our Queens" cats={queens} />
        </section>
      )}
      {(available.length > 0 || planned.length > 0 || previous.length > 0) && (
        <section id="kittens" className="future wrap">
          <h2 className="display">Kittens</h2>
          <CatGroup title="Available Kittens" cats={available} />
          {planned.length > 0 && (
            <div className="cat-group">
              <h3 className="eyebrow">Planned Litters</h3>
              {planned.map((l) => (
                <p key={l.id} className="litter">
                  <strong>{l.title}</strong>
                  {l.description ? ` – ${l.description}` : ""}
                </p>
              ))}
            </div>
          )}
          {previous.length > 0 && (
            <div className="cat-group">
              <h3 className="eyebrow">Previous Litters</h3>
              {previous.map((l) => (
                <p key={l.id} className="litter">
                  <strong>{l.title}</strong>
                </p>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
