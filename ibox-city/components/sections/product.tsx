import { Reveal } from "@/components/reveal";
import { SmartImage } from "@/components/smart-image";

const GALLERY = [
  { num: "01", src: "/images_city/product.png", file: "product.png" },
  { num: "02", src: "/images_city/product111.png", file: "product111.png" },
  { num: "03", src: "/images_city/product222.png", file: "product222.png" },
];

export function Product() {
  return (
    <section className="section product-section" id="produkt">
      <div className="container">
        <div className="product-hero">
          <div className="product-text">
            <Reveal className="eyebrow">Das Produkt</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08} style={{ maxWidth: "18ch" }}>
              Die Lösung —<br />
              <span className="italic">ibox.city</span>.
            </Reveal>
            <Reveal as="p" delay={0.16}>
              Was wäre, wenn ein einziges System Ihre Zielgruppe erkennt, für Sicherheit sorgt und
              gleichzeitig neue Einnahmen schafft? <strong>Genau das ist ibox.city.</strong>
            </Reveal>
            <Reveal as="p" delay={0.24}>
              Die ibox.city ist ein <strong>wetterfestes, intelligentes Outdoor-Möbel</strong>, das
              Werbe- und Informationsdarstellung, Messung von Bewegungsströmen und ein vollwertiges
              Abfallmanagement-System in einem einzigen Produkt vereint.
            </Reveal>
          </div>
          <Reveal className="product-img" delay={0.08}>
            <div className="product-img-glow" />
            <SmartImage
              src="/images_city/product1.png"
              alt="ibox.city Anlage"
              fallback={<div className="product-stage-fallback">[ images_city/product1.png ]</div>}
            />
          </Reveal>
        </div>

        <div className="product-gallery">
          {GALLERY.map((g, i) => (
            <Reveal className="product-gallery-item" key={g.num} delay={i * 0.08}>
              <span className="product-gallery-num">{g.num}</span>
              <SmartImage
                src={g.src}
                alt={`ibox.city Galerie ${g.num}`}
                fallback={<div className="product-gallery-item-fallback">[ {g.file} ]</div>}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="features-head">
          <h3>
            Drei Säulen — ein intelligentes System.
            <br />
            In Rekordzeit an jedem Standort.
          </h3>
          <div className="features-counter">03 / Säulen</div>
        </Reveal>

        <div className="pillars">
          <Reveal className="pillar">
            <div className="pillar-num">01 / Säule</div>
            <div className="pillar-icon">
              <svg viewBox="0 0 32 32">
                <rect x="6" y="4" width="20" height="22" rx="1.5" />
                <line x1="11" y1="29" x2="21" y2="29" />
                <line x1="16" y1="26" x2="16" y2="29" />
              </svg>
            </div>
            <h4>Screen 43&Prime; LCD</h4>
            <p className="pillar-lead">
              Vorreiter in digitaler Werbe- und Informationsdarstellung am POS.
            </p>
            <ul className="pillar-list">
              <li>
                <span>
                  <strong>Automatisierte, bewegte Werbung</strong> — kein Plakatwechsel, kein
                  Streuverlust. Emotionalisierung steigert Verkäufe.
                </span>
              </li>
              <li>
                <span>
                  Gewinnspiele für Kinder, QR-Codes mit Rabatten, Social-Media-Kanäle, Job-Anzeigen
                  — vor der richtigen Filiale, dennoch zentral gesteuert.
                </span>
              </li>
              <li>
                <span>Mitarbeiterinformationen vor und nach den Öffnungszeiten.</span>
              </li>
              <li>
                <span>
                  <strong>24/7 weltweit steuerbar</strong> · Lebensdauer Screen 7 Jahre ·
                  vollumfängliches Wartungspaket.
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="pillar" delay={0.08}>
            <div className="pillar-num">02 / Säule</div>
            <div className="pillar-icon">
              <svg viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="4" />
                <path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.1 2.1M22.4 22.4l2.1 2.1M7.5 24.5l2.1-2.1M22.4 9.6l2.1-2.1" />
              </svg>
            </div>
            <h4>KI-Sensorik</h4>
            <p className="pillar-lead">
              Vorreiter im Einsatz von KI für Echtzeit-Daten und mehr Sicherheit am Standort.
            </p>
            <ul className="pillar-list">
              <li>
                <span>
                  <strong>Kundenanalyse in Echtzeit</strong> — Bewegungsstromanalysen am POS.
                </span>
              </li>
              <li>
                <span>Zählung von Kindern, Einkaufswägen, Tieren, Rollstuhlfahrer:innen.</span>
              </li>
              <li>
                <span>
                  Statistische Auswertungen nach Bedarf (z. B. Anteil Frauen/Männer,
                  Einkaufswagen-Nutzung).
                </span>
              </li>
              <li>
                <span>
                  <strong>Waffenerkennung</strong> erhöht das Sicherheitsgefühl messbar.
                </span>
              </li>
              <li>
                <span>Datenschutzkonform &amp; vollständig anonymisiert.</span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="pillar" delay={0.16}>
            <div className="pillar-num">03 / Säule</div>
            <div className="pillar-icon">
              <svg viewBox="0 0 32 32">
                <path d="M7 10h18l-1.5 18h-15z" />
                <path d="M11 10V6a3 3 0 0 1 6 0v4" />
                <line x1="13" y1="14" x2="13" y2="24" />
                <line x1="19" y1="14" x2="19" y2="24" />
                <line x1="5" y1="10" x2="27" y2="10" />
              </svg>
            </div>
            <h4>(Abfall&#8209;)Behälter</h4>
            <p className="pillar-lead">
              Saubere Umgebung, Kostenersparnis und ein zusammengeräumter Außenauftritt.
            </p>
            <ul className="pillar-list">
              <li>
                <span>
                  <strong>Mülltrennung</strong> mit zwei getrennten Einwurfklappen — geruchsdicht,
                  keine Windverfrachtungen.
                </span>
              </li>
              <li>
                <span>
                  <strong>Zigaretteneinwurf separat</strong> — feuerfest, kein Brandrisiko.
                </span>
              </li>
              <li>
                <span>Hundekotbeutel · Füllstandsmesser · digitale Schlösser optional.</span>
              </li>
              <li>
                <span>Protokollierung aller Entleerungen.</span>
              </li>
              <li>
                <span>Ca. 300 kg Eigengewicht · wetterfest · vandalismus-resistent.</span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Barrierefreiheit Callout */}
        <Reveal className="barrierefrei">
          <div className="barrierefrei-photo">
            <SmartImage
              src="/images_city/kira.png"
              alt="Kira Grünberg neben einer ibox.city"
              fallback={<div className="barrierefrei-photo-fallback">[ images_city/kira.png ]</div>}
            />
          </div>
          <div className="barrierefrei-content-wrap">
            <span className="barrierefrei-eu-mark">EU-Pflicht seit 28.06.2025</span>
            <span className="barrierefrei-tag">Inklusion · Bekenntnis</span>
            <h3>
              Barrierefreie Informationsdarstellung — <span className="italic">auf Augenhöhe.</span>
            </h3>
            <p>
              ibox.city erfüllt die seit 28.06.2025 geltende EU-Pflicht zur barrierefreien
              Informationsdarstellung. <strong>Augenhöhe für Rollstuhlfahrer</strong> ist ein
              Statement der Bekenntnis zur Inklusion.
            </p>
            <div className="barrierefrei-testimonial">
              <div>
                <div className="barrierefrei-testimonial-name">
                  <em>Kira Grünberg</em>
                </div>
                <div className="barrierefrei-testimonial-role">
                  Ehemalige Stabhochspringerin · ibox-Testimonial
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
