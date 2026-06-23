"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  num: string;
  title: string;
  text: string;
  videoSrc: string;
  videoLabel: string;
};

export function EinsatzVideoCard({ num, title, text, videoSrc, videoLabel }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.button
        type="button"
        className="einsatz-card einsatz-card-video"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -40px 0px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <span className="einsatz-card-play" aria-hidden="true" />
        <div className="einsatz-icon">
          <svg viewBox="0 0 32 32">
            <path d="M4 12l12-7 12 7v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V12z" />
            <path d="M12 28V18h8v10" />
            <line x1="4" y1="12" x2="28" y2="12" />
          </svg>
        </div>
        <div className="einsatz-num">{num}</div>
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="einsatz-video-pill">▶ Video ansehen</span>
      </motion.button>

      {open && (
        <div
          className="lightbox open"
          role="dialog"
          aria-label="Video-Player"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="lightbox-inner">
            <div className="lightbox-bar">
              <span className="lightbox-label">{videoLabel}</span>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Schließen"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="lightbox-frame">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video src={videoSrc} controls autoPlay preload="metadata" playsInline />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
