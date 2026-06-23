import { Reveal } from "@/components/reveal";

export function VideoSection() {
  return (
    <section className="video-section">
      <div className="container">
        <div className="video-head">
          <Reveal className="eyebrow">Im Überblick</Reveal>
          <Reveal as="h2" className="section-title" delay={0.08}>
            Ein <span className="italic">Kurzvideo</span> als Zusammenfassung.
          </Reveal>
          <Reveal as="p" delay={0.16}>
            Das Wichtigste in zwei Minuten — vom Konzept bis zum Standort im Einsatz.
          </Reveal>
        </div>
        <Reveal className="video-frame" delay={0.16}>
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video controls preload="metadata" playsInline>
            <source src="/images_city/iboxvideo1.mp4" type="video/mp4" />
            Ihr Browser unterstützt dieses Video-Format nicht.
          </video>
          <div className="video-corners">
            <span />
            <span />
            <span />
            <span />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
