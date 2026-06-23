import { Reveal } from "@/components/reveal";
import { SmartImage } from "@/components/smart-image";
import { branding } from "@/lib/branding";

export function Contact() {
  return (
    <section className="section contact-section" id="kontakt">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-photo-wrap">
            <div className="contact-photo-bg" />
            <div className="contact-photo-frame">
              Ihr
              <br />
              Ansprech-
              <br />
              partner
            </div>
            <SmartImage
              src="/images_city/alexander.png"
              alt="Alexander Frank, Gründer"
              className="contact-photo"
              fallback={<div className="contact-photo-fallback">[ images_city/alexander.png ]</div>}
            />
          </Reveal>
          <div className="contact-text">
            <Reveal className="eyebrow">Kontakt</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Sprechen Sie
              <br />
              direkt mit dem
              <br />
              <span className="italic">Gründer.</span>
            </Reveal>
            <Reveal className="contact-name" delay={0.16}>
              Alexander Frank
            </Reveal>
            <Reveal className="contact-role" delay={0.16}>
              Gründer &amp; Geschäftsführer · ibox Gruppe
            </Reveal>
            <Reveal as="p" className="contact-bio" delay={0.24}>
              <em>Magister iuris</em> (Graz) und <em>Master of Business Law</em> (Innsbruck).
              Verantwortlich für Vertrieb, Marketing und strategische Partnerschaften der ibox
              Gruppe — und Ihr persönlicher Ansprechpartner.
            </Reveal>
            <Reveal className="contact-links" delay={0.24}>
              <a href={branding.calendlyUrl} className="contact-link primary" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24">
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
                Video-Call vereinbaren
              </a>
              <a href={`mailto:${branding.contactEmail}`} className="contact-link">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
                {branding.contactEmail}
              </a>
            </Reveal>
            <Reveal className="locations">
              <div className="location">
                <div className="location-tag">Management</div>
                <div className="location-addr">
                  Opernring 1
                  <br />
                  1010 Wien
                  <br />
                  R745 – 748
                </div>
              </div>
              <div className="location">
                <div className="location-tag">Entwicklung</div>
                <div className="location-addr">
                  Saaz 102 / 3
                  <br />
                  8341 Paldau
                  <br />
                  Steiermark
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
