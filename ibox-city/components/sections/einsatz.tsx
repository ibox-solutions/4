import { Reveal } from "@/components/reveal";
import { EinsatzVideoCard } from "./einsatz-video-card";

const CARDS = [
  {
    num: "02 / Travel",
    title: "Flughäfen",
    text: "Hohe Verweildauer, kaufkräftige Zielgruppe, internationales Premium-Targeting in High-Dwell-Bereichen — ideal für Markeninszenierungen.",
    icon: (
      <svg viewBox="0 0 32 32">
        <path d="M16 4l3 8h10l-8 6 3 9-8-6-8 6 3-9-8-6h10z" strokeWidth="1" />
        <path d="M3 28h26" />
      </svg>
    ),
  },
  {
    num: "03 / Transit",
    title: "Bahnhöfe",
    text: "Pendler:innenfrequenz und tägliche Touchpoints — maximale Wiederholung der Werbebotschaft auf vorhersagbarer Zielgruppe.",
    icon: (
      <svg viewBox="0 0 32 32">
        <rect x="6" y="4" width="20" height="20" rx="2" />
        <circle cx="11" cy="20" r="2" />
        <circle cx="21" cy="20" r="2" />
        <path d="M6 14h20M9 28l3-4M23 28l-3-4" />
      </svg>
    ),
  },
  {
    num: "04 / Shopping",
    title: "Einkaufszentren",
    text: "Shopping-Hotspots mit hoher Verweildauer und Kaufabsicht — der ideale Kontext für Aktivierungs- und Promo-Kampagnen.",
    icon: (
      <svg viewBox="0 0 32 32">
        <path d="M5 12h22l-2 14H7L5 12z" />
        <path d="M10 12V8a6 6 0 0 1 12 0v4" />
      </svg>
    ),
  },
  {
    num: "05 / Health",
    title: "Gesundheitszentren",
    text: "Wartebereiche mit hoher Aufmerksamkeit — ideal für Health-Marketing, Patient:innen-Information und vertrauensorientierte Markenkommunikation.",
    icon: (
      <svg viewBox="0 0 32 32">
        <rect x="4" y="6" width="24" height="20" rx="2" />
        <path d="M16 12v8M12 16h8" />
      </svg>
    ),
  },
  {
    num: "06 / Public",
    title: "Öffentlicher Raum",
    text: "Plätze, Promenaden, urbane Treffpunkte — als Teil der digitalen Stadtinfrastruktur, mit Mehrwert über Werbung hinaus.",
    icon: (
      <svg viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="11" />
        <path d="M5 16h22M16 5c4 3 4 19 0 22M16 5c-4 3-4 19 0 22" />
      </svg>
    ),
  },
];

export function Einsatz() {
  return (
    <section className="section einsatz-section" id="einsatz">
      <div className="container">
        <div className="einsatz-head">
          <div>
            <Reveal className="eyebrow">Einsatzbereiche</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Überall dort, wo <span className="italic">Menschen</span> vorbeikommen.
            </Reveal>
          </div>
          <Reveal as="p" delay={0.16}>
            ibox.city ist nicht auf Filialeingänge beschränkt — die Anlage funktioniert überall, wo{" "}
            <strong>Frequenz auf Aufmerksamkeit trifft</strong>: am Eingang, in Wartebereichen, an
            Verkehrsknotenpunkten und im öffentlichen Raum.
          </Reveal>
        </div>

        <div className="einsatz-grid">
          <EinsatzVideoCard
            num="01 / Retail"
            title="Filialeingänge"
            text="Werbung am Point of Sale — direkt im Sichtfeld der Kund:innen vor dem Eintritt. Hohe Frequenz, klare Zielgruppe, perfekter Kontext."
            videoSrc="/images_city/filialeingang.mp4"
            videoLabel="Filialeingänge · Beispiel"
          />
          {CARDS.map((c, i) => (
            <Reveal className="einsatz-card" key={c.num} delay={(i % 3) * 0.08}>
              <div className="einsatz-icon">{c.icon}</div>
              <div className="einsatz-num">{c.num}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
