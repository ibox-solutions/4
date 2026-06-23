# ibox.city

Landingpage für **ibox.city** — ein Produkt von ibox (Full-Service-Provider für
digitale Werbeinfrastruktur). Neu aufgebaut mit **Next.js 15**, **TypeScript**,
**Tailwind CSS** und **Framer Motion**.

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # Produktions-Build
npm run start    # Produktions-Server
```

## Struktur

```
app/
  layout.tsx        Fonts (next/font) + Metadata + Branding
  page.tsx          Komposition aller Sektionen
  globals.css       Komplettes Design-System (portiert, sauberes UTF-8)
components/
  reveal.tsx        Scroll-Animation via Framer Motion
  smart-image.tsx   Bild mit grafischem Fallback (für fehlende Assets)
  site-header.tsx   Utility-Bar + Navigation
  site-footer.tsx   Footer + Impressum
  apply-branding.tsx  Wendet optionale Akzentfarbe an
  sections/         Eine Datei pro Seitensektion
lib/
  branding.ts       Zentrale, pro-Pitch anpassbare Konfiguration
public/images_city/ Bilder & Videos (siehe README dort)
```

## Branding pro Pitch

Die Original-Vorlage konnte über `window.IBOX_CONFIG` pro Adressat angepasst
werden. Hier ist das in [`lib/branding.ts`](lib/branding.ts) zentralisiert:
Akzentfarbe, Seitentitel/Beschreibung, Kontakt-E-Mail, Calendly- und
Portfolio-Link. Akzentfarbe einfach setzen:

```ts
export const branding: Branding = {
  // ...
  accent: { main: "#FFC72C", bright: "#FFD75E" },
};
```

## Assets

Echte Bilder/Videos nach `public/images_city/` legen — siehe die README dort.
Fehlende Dateien werden durch Platzhalter ersetzt, die Seite bleibt funktional.
