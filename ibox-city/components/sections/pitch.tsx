import { Reveal } from "@/components/reveal";

type PitchItem = {
  num: string;
  label: string;
  problem: React.ReactNode;
  text: React.ReactNode;
  solution: React.ReactNode;
};

const ITEMS: PitchItem[] = [
  {
    num: "Problem 01",
    label: "Wahrnehmung",
    problem: (
      <>
        Statische Plakate werden nicht mehr <span className="italic">wahrgenommen</span>.
      </>
    ),
    text: (
      <>
        Spätestens seit der <em>Generation Z</em> konsumieren wir ohnehin nur noch bewegte Bilder.
        Fakt: Wenn Informationen im öffentlichen Raum ankommen sollen, müssen sie sich{" "}
        <strong>bewegen</strong>.
      </>
    ),
    solution: (
      <>
        43-Zoll-Outdoor-LCD mit dynamischen Bewegtbildern. <strong>Automatisierte, bewegte
        Werbung</strong> — kein Plakatwechsel, kein Streuverlust, zentral gesteuert.
      </>
    ),
  },
  {
    num: "Problem 02",
    label: "Demographie",
    problem: (
      <>
        Die ganze Welt kennt ihre Kunden — die <span className="italic">EU</span> nicht.
      </>
    ),
    text: (
      <>
        Während Big-Tech-Plattformen alles über die Nutzer:innen wissen, wissen Marken kaum etwas
        über die Menschen, die täglich vor ihrer Tür vorbeigehen.
      </>
    ),
    solution: (
      <>
        <strong>Datenschutzkonformes Analysetool</strong> zur anonymisierten Erhebung
        demographischer Daten — direkt am Standort, vollständig nach EU-Recht.
      </>
    ),
  },
  {
    num: "Problem 03",
    label: "Erscheinungsbild",
    problem: (
      <>
        Unaufgeräumte <span className="italic">Eingangsbereiche</span>.
      </>
    ),
    text: (
      <>
        Mülleimer, Aschenbecher, Sammelboxen, Hundekot-Spender — der typische Filialeingang ist ein
        Patchwork aus Provisorien, das das Markenerlebnis schwächt.
      </>
    ),
    solution: (
      <>
        Ein einziges, <strong>multifunktionales Gerät</strong> — solide, massiv, integriert.
        Hinterlässt einen aufgeräumten, professionellen Eindruck am Standort.
      </>
    ),
  },
];

export function Pitch() {
  return (
    <section className="section pitch-section" id="pitch">
      <div className="container">
        <Reveal className="eyebrow" style={{ marginBottom: 56 }}>
          Welche Probleme wir lösen
        </Reveal>

        <div className="pitch-list">
          {ITEMS.map((item) => (
            <Reveal as="article" className="pitch-item" key={item.num}>
              <div className="pitch-meta">
                <span className="pitch-meta-num">{item.num}</span>
                <span className="pitch-meta-label">{item.label}</span>
              </div>
              <div className="pitch-problem">
                <h3>{item.problem}</h3>
                <p>{item.text}</p>
              </div>
              <div className="pitch-solution">
                <div className="pitch-solution-tag">ibox.city löst das</div>
                <p>{item.solution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
