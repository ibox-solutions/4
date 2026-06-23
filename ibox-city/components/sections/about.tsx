import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section className="section about" id="ueber">
      <div className="container">
        <Reveal className="eyebrow">Über das Produkt</Reveal>
        <Reveal as="h2" className="section-title" delay={0.08}>
          ibox.city — eines der Systeme von <span className="italic">ibox</span>, dem{" "}
          <span className="green">Full-Service-Provider</span> für digitale Werbeinfrastruktur.
        </Reveal>
        <Reveal as="p" className="about-lead" delay={0.16}>
          <strong>Die ibox.city schafft Mehrwert.</strong> Sie verbindet das Notwendige mit dem
          Nützlichen, wodurch sie ausschließlich Mehrwert erzeugt — ein integriertes System aus
          Werbe- und Informationsdarstellung, KI-Sensorik und Abfallmanagement, schlüsselfertig in
          einer wetterfesten Anlage.
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-card">
            <div className="about-card-label">Im Portfolio</div>
            <div className="about-card-num">
              Produkt von <span className="italic accent">ibox</span>
            </div>
            <div className="about-card-text">
              ibox ist <strong>Full-Service-Provider</strong> für digitale Infrastruktur im
              öffentlichen Raum. ibox.city ist die integrierte Werbe- und Service-Anlage aus diesem
              Portfolio.
            </div>
          </Reveal>
          <Reveal className="about-card" delay={0.08}>
            <div className="about-card-label">Geschäftsmodell</div>
            <div className="about-card-num">
              as a <span className="accent">Service</span>
            </div>
            <div className="about-card-text">
              Kein Asset-Kauf, keine Anlage, keine Wartungspauschale. <strong>Sie nutzen, wir
              betreiben</strong> — über die gesamte Vertragslaufzeit als langfristiger Partner zur
              Ökonomisierung Ihrer Werbewerte.
            </div>
          </Reveal>
          <Reveal className="about-card" delay={0.16}>
            <div className="about-card-label">Engineering</div>
            <div className="about-card-num">
              Made in <span className="italic accent">Austria</span>
            </div>
            <div className="about-card-text">
              Wetterfest, vandalismus-resistent, ca. <strong>300 kg Eigengewicht</strong>.
              Entwicklung und Produktion in der Steiermark — für eine Anlage, die im öffentlichen
              Raum bestehen muss.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
