import { Reveal } from "@/components/reveal";

export function Manifesto() {
  return (
    <section className="manifesto-section" id="identitaet">
      <div className="container">
        <div className="manifesto-grid">
          <div className="manifesto-quote-block">
            <div className="manifesto-eyebrow">Identität</div>
            <Reveal as="h2" className="manifesto-headline">
              Ein <span className="green">iPhone</span> ist kein Telefon.
              <br />
              Eine <span className="green">ibox</span> ist kein Mülleimer.
            </Reveal>
            <Reveal as="p" className="manifesto-sub" delay={0.08}>
              Wir sind ein <strong>Software-Unternehmen</strong>, das seine Intelligenz in sehr
              stabile Hardware gießt.
            </Reveal>
          </div>
          <div className="manifesto-details">
            <Reveal className="manifesto-detail" delay={0.16}>
              <span className="manifesto-detail-tag">Software</span>
              <h4>Inhouse entwickelt.</h4>
              <p>
                Vom CMS über die KI-Sensorik-Auswertung bis zum Steuerungs-Layer — <strong>alle
                Software-Lösungen kommen aus einer Hand</strong>. Keine Black-Box-Komponenten, keine
                Lizenz-Abhängigkeiten.
              </p>
            </Reveal>
            <Reveal className="manifesto-detail" delay={0.24}>
              <span className="manifesto-detail-tag">Reichweite</span>
              <h4>Full-Service-Provider.</h4>
              <p>
                Für <strong>digitale Mediendarstellung im Innen- und Außenbereich</strong>. Von der
                Konzeption über die Hardware bis zum Betrieb — alles aus einem Haus.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
