import { Reveal } from "@/components/reveal";

const BAD = [
  <>
    <strong>Hohe Investitionen</strong> in Hardware, Verkabelung, Statik.
  </>,
  <>
    <strong>Bauarbeiten</strong> am laufenden Betrieb — Lärm, Sperrzonen, Termindruck.
  </>,
  <>
    <strong>Laufende Wartung</strong> auf eigene Rechnung: Software, Display-Tausch, Reinigung.
  </>,
  <>Negativer Cashflow für 2–3 Jahre, bevor die Fläche überhaupt anfängt, sich zu rechnen.</>,
  <>Risiko der technischen Veralterung — eigenes Asset, eigenes Risiko.</>,
];

const GOOD = [
  <>
    <strong>Keine Investitionen erforderlich</strong>, keine Bauarbeiten, keine Wartung —
    schlüsselfertig in Rekordzeit.
  </>,
  <>
    <strong>Vollumfängliches Wartungspaket</strong> inkludiert — keine operative Verantwortung.
  </>,
  <>
    <strong>Positiver Cashflow ab Tag 1</strong> aus dem Werbewert vor Ihrem Standort.
  </>,
  <>
    Vorreiter in <strong>Innovation, Sicherheit und Inklusion</strong> — als Markenpositionierung.
  </>,
  <>
    <strong>Kooperationsmodelle</strong>: Servicegebühr senkbar bis auf NULL Euro.
  </>,
];

export function Vorteile() {
  return (
    <section className="section problem-section dark" id="vorteile">
      <div className="container">
        <div className="problem-head">
          <Reveal className="eyebrow" style={{ display: "inline-flex" }}>
            Problem &amp; Lösung
          </Reveal>
          <Reveal as="h2" className="section-title" delay={0.08}>
            Werbewerte am Standort <span className="italic">entstehen ohnehin.</span>
          </Reveal>
          <Reveal as="p" delay={0.16}>
            Die Frage ist nur, ob sie als ungenutzter Raum weiterlaufen — oder als monetarisierter
            Kanal.
          </Reveal>
        </div>

        <div className="compare">
          <Reveal className="compare-col bad">
            <div className="compare-tag">Klassisch · CapEx-Modell</div>
            <h3>Selbst bauen, selbst tragen.</h3>
            <ul className="compare-list">
              {BAD.map((item, i) => (
                <li key={i}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="compare-vs">vs.</div>
          <Reveal className="compare-col good" delay={0.16}>
            <div className="compare-tag">Mit ibox.city — as a service</div>
            <h3>Nutzen, vermarkten, profitieren.</h3>
            <ul className="compare-list">
              {GOOD.map((item, i) => (
                <li key={i}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
