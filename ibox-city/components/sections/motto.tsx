import { Reveal } from "@/components/reveal";

export function Motto() {
  return (
    <section className="motto-section">
      <div className="container">
        <Reveal className="motto-quote">
          <span className="open-q">„</span>Mit den Systemen von{" "}
          <span className="green-word">ibox</span> monetarisieren wir die Werbewerte Ihrer
          Standorte.<span className="close-q">“</span>
        </Reveal>
        <Reveal className="motto-author" delay={0.08}>
          <strong>Alexander Frank</strong> · Gründer &amp; Geschäftsführer
        </Reveal>
      </div>
    </section>
  );
}
