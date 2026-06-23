/**
 * Branding-Layer (Nachbau der window.IBOX_CONFIG-Engine aus der Vorlage).
 *
 * Diese Datei zentralisiert alle pro-Pitch anpassbaren Werte. Standardmäßig
 * läuft die Seite mit der ibox.city-Standardkonfiguration. Für einen
 * individuellen Pitch einfach Felder überschreiben — die Komponenten lesen
 * von hier, und <ApplyBranding> setzt eine optionale Akzentfarbe als CSS-Var.
 */

export type Branding = {
  pageTitle: string;
  pageDescription: string;
  /** Optional: überschreibt die Akzentfarbe (Standard: ibox-Grün). */
  accent?: { main?: string; bright?: string; deep?: string; dark?: string };
  contactEmail: string;
  calendlyUrl: string;
  portfolioUrl: string;
};

export const branding: Branding = {
  pageTitle: "ibox.city — Ein Produkt von ibox",
  pageDescription:
    "ibox.city digitalisiert Filialeingänge, Bahnhöfe, Flughäfen, Einkaufszentren und den öffentlichen Raum zu modernen Werbeflächen. Ein Produkt von ibox — Full-Service-Provider für digitale Werbeinfrastruktur.",
  contactEmail: "frank@ibox.eu.com",
  calendlyUrl: "https://calendly.com/frank-ibox/video-call",
  portfolioUrl: "https://ibox.eu",
};
