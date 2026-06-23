export function SiteHeader() {
  return (
    <>
      {/* Top Utility Bar */}
      <div className="utility">
        <div className="utility-inner">
          <span className="bridge-product">
            Produktseite <strong>ibox.city</strong>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo-link" aria-label="ibox.city">
            <div className="nav-logo-stack">
              <span className="nav-logo-fallback">
                ibox<span className="green">.city</span>
              </span>
              <span className="nav-logo-sub">
                ein Produkt von <strong>ibox</strong>
              </span>
            </div>
          </a>
          <div className="nav-links">
            <a href="#produkt">Produkt</a>
            <a href="#einsatz">Einsatz</a>
            <a href="#modelle">Modelle</a>
            <a href="#cashflow">Cashflow</a>
            <a href="#kontakt">Kontakt</a>
          </div>
          <a href="#kontakt" className="nav-cta">
            Kontakt
          </a>
        </div>
      </nav>
    </>
  );
}
