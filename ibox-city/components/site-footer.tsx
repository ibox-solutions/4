import { branding } from "@/lib/branding";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              ibox<span className="green">.city</span>
            </div>
            <div className="footer-brand-tag">
              <span className="arr">↳</span> Ein Produkt von ibox
            </div>
            <p>
              ibox.city digitalisiert Standorte zu modernen Werbeflächen — von Filialeingängen bis
              zu Bahnhöfen, Flughäfen, Einkaufszentren, Gesundheitszentren und im öffentlichen Raum.
              Schlüsselfertig. Ohne Investitionen.
            </p>
          </div>
          <div className="footer-imprint">
            <div className="footer-imprint-tag">Impressum</div>
            first ibox rental GmbH &amp; Co KG
            <br />
            FN 650827z · ATU8212740
            <br />
            Opernring 1, 1010 Wien
            <br />
            Saaz 102/3, 8341 Paldau
            <br />
            <a href={`mailto:${branding.contactEmail}`}>{branding.contactEmail}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} ibox® · Alle Rechte vorbehalten</span>
          <span className="product-mark">ibox.city · ein Produkt von ibox</span>
        </div>
      </div>
    </footer>
  );
}
