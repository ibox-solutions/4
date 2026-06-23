"use client";

import { useState, type ReactNode } from "react";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** Wird angezeigt, wenn das Bild (noch) nicht vorhanden ist. */
  fallback: ReactNode;
};

/**
 * Bild mit grafischem Fallback — entspricht den onerror-Handlern der Vorlage.
 * Solange echte Assets in /public/images_city fehlen, erscheint der Platzhalter.
 */
export function SmartImage({ src, alt, className, fallback }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
