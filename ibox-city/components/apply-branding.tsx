"use client";

import { useEffect } from "react";
import { branding } from "@/lib/branding";

/**
 * Setzt eine optionale, pro-Pitch konfigurierte Akzentfarbe als CSS-Variablen.
 * Ohne `branding.accent` bleibt das Standard-Grün aus globals.css aktiv.
 */
export function ApplyBranding() {
  useEffect(() => {
    const accent = branding.accent;
    if (!accent) return;
    const root = document.documentElement;
    if (accent.main) root.style.setProperty("--green", accent.main);
    if (accent.bright) root.style.setProperty("--green-bright", accent.bright);
    if (accent.deep) root.style.setProperty("--green-deep", accent.deep);
    if (accent.dark) root.style.setProperty("--green-dark", accent.dark);
  }, []);

  return null;
}
