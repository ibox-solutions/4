import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-text">
          <Reveal className="hero-eyebrow">ibox.city · Digital Out-of-Home</Reveal>
          <Reveal as="h1" delay={0.08}>
            Wir bauen Stadtmöbel,
            <br />
            die <span className="accent">Geld verdienen</span>.
          </Reveal>
          <Reveal as="p" className="hero-tagline-plain" delay={0.16}>
            ibox.city ist eine schlüsselfertige Werbeanlage für jeden Standort —{" "}
            <strong>als Service, nicht als Investment.</strong>
          </Reveal>
          <Reveal className="hero-cta-row" delay={0.24}>
            <a href="#cashflow" className="btn-primary">
              So funktioniert&rsquo;s
            </a>
            <a href="#kontakt" className="btn-ghost">
              Kontakt
            </a>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={0.16}>
          <div className="product-stage">
            <div className="product-grid-bg" />
            <div className="product-glow" />
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images_city/product.png"
              aria-label="ibox.city Anlage"
            >
              <source src="/images_city/product.mp4" type="video/mp4" />
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
