import { Reveal } from "@/components/reveal";
import { branding } from "@/lib/branding";

const CARDS = [
  {
    title: "e-Bike-Ladestationen",
    text: "Ladestation für E-Bikes als integrierte Service-Infrastruktur an Standorten und im öffentlichen Raum.",
    icon: (
      <svg viewBox="0 0 32 32">
        <circle cx="10" cy="22" r="4" />
        <circle cx="22" cy="22" r="4" />
        <path d="M10 22l4-10h6l4 10M14 12l-2-4h-2" />
        <path d="M22 22l-2-12" />
      </svg>
    ),
  },
  {
    title: "Defibrillator-Stationen",
    text: "Öffentlich zugängliche AED-Stationen — als sichtbarer Beitrag zur Erste-Hilfe-Infrastruktur.",
    icon: (
      <svg viewBox="0 0 32 32">
        <path d="M16 4v8M12 8h8M6 18l4 6h4l2-4 3 6 4-8h3" />
        <rect x="4" y="14" width="24" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: "Wasserspender",
    text: "Trinkbrunnen und Wasserspender als nachhaltiges Service-Angebot für Plätze, Parks und Filialen.",
    icon: (
      <svg viewBox="0 0 32 32">
        <path d="M16 4c-4 6-7 10-7 14a7 7 0 0 0 14 0c0-4-3-8-7-14z" />
        <path d="M11 18a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    title: "Event-Boxen",
    text: "Modulare Strukturen für Events, Pop-ups und temporäre Installationen — flexibel einsetzbar.",
    icon: (
      <svg viewBox="0 0 32 32">
        <rect x="4" y="8" width="24" height="18" rx="2" />
        <path d="M4 14h24M10 8V4M22 8V4" />
      </svg>
    ),
  },
  {
    title: "Stelen",
    text: "Klassische und digitale Stelen-Systeme für Beschilderung, Information und Markenkommunikation.",
    icon: (
      <svg viewBox="0 0 32 32">
        <rect x="11" y="4" width="10" height="22" rx="1" />
        <path d="M16 26v4M11 26h10" />
      </svg>
    ),
  },
  {
    title: "Gesamtausstattungen",
    text: "Komplette ibox Setup-Pakete für Standorte und Areale — schlüsselfertig kombiniert aus dem ibox Portfolio.",
    icon: (
      <svg viewBox="0 0 32 32">
        <rect x="3" y="6" width="26" height="20" rx="1.5" />
        <path d="M3 12h26M9 6V4M16 6V4M23 6V4M9 16h4M16 16h4M9 20h4M16 20h4" />
      </svg>
    ),
  },
];

export function Portfolio() {
  return (
    <section className="section portfolio-section">
      <div className="container">
        <div className="portfolio-head">
          <div>
            <Reveal className="eyebrow">Mehr von ibox</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              ibox.city ist Teil eines vollständigen <span className="italic">Portfolios</span>.
            </Reveal>
          </div>
          <Reveal as="p" delay={0.16}>
            ibox ist <strong>Full-Service-Provider</strong> für digitale Infrastruktur im
            öffentlichen Raum — von Einzelsystemen bis zur Gesamtausstattung. ibox.city ist eines
            davon.
          </Reveal>
        </div>

        <div className="portfolio-grid">
          <Reveal className="portfolio-card portfolio-card-this">
            <div className="portfolio-icon">
              <svg viewBox="0 0 32 32">
                <rect x="8" y="4" width="16" height="22" rx="2" />
                <circle cx="16" cy="20" r="2" />
                <line x1="12" y1="8" x2="20" y2="8" />
              </svg>
            </div>
            <div className="you-are-here">Diese Seite</div>
            <h4>ibox.city</h4>
            <p>
              Integrierte Werbe- und Service-Anlage mit Screen, KI-Sensorik und Abfallmanagement —
              schlüsselfertig, ohne CapEx.
            </p>
          </Reveal>

          {CARDS.map((c, i) => (
            <Reveal className="portfolio-card" key={c.title} delay={((i + 1) % 4) * 0.08}>
              <div className="portfolio-icon">{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </Reveal>
          ))}

          <Reveal
            as="a"
            className="portfolio-card portfolio-cta"
            href={branding.portfolioUrl}
            target="_blank"
            rel="noopener"
            delay={0.08}
          >
            <div className="portfolio-icon">
              <svg viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="11" />
                <path d="M5 16h22M16 5c4 3 4 19 0 22M16 5c-4 3-4 19 0 22" />
              </svg>
            </div>
            <div className="cta-tag">Vollständiges Portfolio</div>
            <h4>ibox.eu →</h4>
            <p>
              Alle Systeme von ibox im Überblick — Full-Service-Provider für digitale
              Werbeinfrastruktur.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
