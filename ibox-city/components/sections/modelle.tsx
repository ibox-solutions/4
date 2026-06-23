import { Reveal } from "@/components/reveal";

type Modell = {
  tag: string;
  name: React.ReactNode;
  ai?: boolean;
  features: React.ReactNode[];
};

const MODELLE: Modell[] = [
  {
    tag: "Hardware · Standard",
    name: (
      <>
        ibox.city<span className="dim">.</span>one
      </>
    ),
    features: [
      <>43&Prime; Outdoor-LCD, 24/7 weltweit steuerbar</>,
      <>Standard-Sensorik &amp; Frequenzerfassung</>,
      <>
        <strong>Müll- &amp; Hundekot-Spender</strong> integriert
      </>,
      <>Voller Funktionsumfang der ibox.city</>,
    ],
  },
  {
    tag: "+ KI-Sensorik",
    ai: true,
    name: (
      <>
        ibox.city<span className="dim">.</span>one<span className="ai-suffix">.ai</span>
      </>
    ),
    features: [
      <>43&Prime; Outdoor-LCD, 24/7 weltweit steuerbar</>,
      <>
        <strong>KI-gestützte Sensorik</strong> &amp; erweiterte Bewegungsanalyse
      </>,
      <>Demografische Frequenz-Auswertungen</>,
      <>Echtzeit-Datenintelligenz für Vermarktung</>,
    ],
  },
  {
    tag: "Hardware · Premium",
    name: (
      <>
        ibox.city<span className="dim">.</span>two
      </>
    ),
    features: [
      <>43&Prime; Outdoor-LCD in Premium-Konfiguration</>,
      <>Erweiterte Sensorik-Vorbereitung</>,
      <>Premium-Materialien &amp; -Verarbeitung</>,
      <>Für besonders repräsentative Standorte</>,
    ],
  },
  {
    tag: "Premium + KI-Sensorik",
    ai: true,
    name: (
      <>
        ibox.city<span className="dim">.</span>two<span className="ai-suffix">.ai</span>
      </>
    ),
    features: [
      <>43&Prime; Outdoor-LCD in Premium-Konfiguration</>,
      <>
        <strong>KI-gestützte Sensorik</strong> in Premium-Variante
      </>,
      <>Volles Datenintelligenz-Paket</>,
      <>Top-Tier für Flagship-Standorte</>,
    ],
  },
];

export function Modelle() {
  return (
    <section className="section modelle-section" id="modelle">
      <div className="container">
        <div className="modelle-head">
          <div>
            <Reveal className="eyebrow">Modellvarianten</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Vier Konfigurationen — <span className="italic">eine</span> Plattform.
            </Reveal>
          </div>
          <Reveal as="p" delay={0.16}>
            ibox.city ist in <strong>zwei Hardware-Varianten</strong> erhältlich — jeweils auch als{" "}
            <strong>.ai-Variante</strong> mit integrierter, KI-gestützter Sensorik. Display-Größe
            immer <strong>43 Zoll</strong> als Outdoor-LCD.
          </Reveal>
        </div>

        <div className="modelle-grid">
          {MODELLE.map((m, i) => (
            <Reveal className={`modell-card${m.ai ? " ai" : ""}`} key={i} delay={(i % 2) * 0.08}>
              <div className="modell-tag">{m.tag}</div>
              <div className="modell-name">{m.name}</div>
              <ul className="modell-features">
                {m.features.map((f, j) => (
                  <li key={j}>{f}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
