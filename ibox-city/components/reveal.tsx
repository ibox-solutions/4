"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

type RevealTag = "div" | "section" | "article" | "h1" | "h2" | "h3" | "h4" | "p" | "li" | "span" | "a";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Verzögerung in Sekunden (ersetzt die .delay-1/2/3-Klassen). */
  delay?: number;
  as?: RevealTag;
  style?: CSSProperties;
  href?: string;
  target?: string;
  rel?: string;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

/**
 * Scroll-Reveal via Framer Motion — ersetzt den IntersectionObserver +
 * .reveal-Klassen der Original-Vorlage. Rendert direkt als das gewünschte
 * Element (kein zusätzlicher Wrapper), damit Grid-Layouts intakt bleiben.
 */
export function Reveal({ children, className, delay = 0, as = "div", ...rest }: RevealProps) {
  // motion[as] ist je nach Tag unterschiedlich typisiert; `any` hält den
  // generischen Wrapper schlank, ohne die Aufrufer einzuschränken.
  const MotionTag = motion[as] as React.ElementType;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
