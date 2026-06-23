import { Reveal } from "@/components/reveal";

export function Cashflow() {
  return (
    <section className="section cashflow-section" id="cashflow">
      <div className="container">
        <div className="cashflow-head">
          <div>
            <Reveal className="eyebrow">Das Modell</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Cashflow ab Tag 1.
            </Reveal>
          </div>
          <Reveal as="p" delay={0.16}>
            Bei <strong>ibox as a service</strong> gibt es kein Investment — nur eine monatliche
            Service-Gebühr. Diese wird durch den Werbewert finanziert, der ab dem ersten Tag
            entsteht: <strong>aus jedem Vorbeigehen wird Sichtung — aus Sichtung wird Wert.</strong>
          </Reveal>
        </div>

        <Reveal className="cashflow-loop">
          <svg className="loop-svg" viewBox="0 0 400 400">
            <circle className="loop-track" cx="200" cy="200" r="170" />
            <circle className="loop-pulse" cx="200" cy="200" r="170" />
          </svg>

          <div className="loop-center">
            <div className="product-text">
              ibox<span className="green">.city</span>
            </div>
            <div className="small">in motion</div>
          </div>

          <div className="loop-node accent">
            <span className="num">01</span> Kein Investment
          </div>
          <div className="loop-node">
            <span className="num">02</span> ibox.city im Einsatz
          </div>
          <div className="loop-node">
            <span className="num">03</span> Jeder Besuch = Sichtung
          </div>
          <div className="loop-node">
            <span className="num">04</span> Werbewert entsteht
          </div>
        </Reveal>

        <div className="promise-grid">
          <Reveal className="promise-card">
            <div className="promise-tag">as a service</div>
            <ul className="promise-list">
              <li>Keine Investitionen notwendig</li>
              <li>Keine Baumaßnahmen erforderlich</li>
              <li>Wartung inklusive</li>
            </ul>
          </Reveal>
          <Reveal className="promise-card dark" delay={0.08}>
            <div className="promise-tag">Vermarktung</div>
            <div className="promise-num">
              0<span className="unit">€ möglich</span>
            </div>
            <h4>Service-Gebühr senkbar bis auf NULL Euro.</h4>
            <p>
              Ergänzend zu Ihrer hausinternen Vermarktung bieten wir{" "}
              <strong>Kooperationsmodelle</strong> mit unserem Sales-Netzwerk — bei denen sich die
              monatliche Service-Gebühr stufenweise auf bis zu NULL Euro senken kann.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
