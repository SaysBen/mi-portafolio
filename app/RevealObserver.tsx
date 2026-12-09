"use client";

import { useEffect } from "react";

// Duración aproximada de la pantalla de carga; los reveals esperan a que termine.
const INTRO_MS = 1300;

/**
 * Revela los elementos con [data-reveal] al entrar en pantalla (IntersectionObserver
 * nativo). El CSS solo los oculta si el script del <head> marcó data-js,
 * así que sin JS todo el contenido queda visible.
 */
export default function RevealObserver() {
  useEffect(() => {
    (window as unknown as { __revealReady?: boolean }).__revealReady = true;

    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const playing = document.documentElement.dataset.intro === "play";
    const delay = playing ? Math.max(0, INTRO_MS - performance.now()) : 0;
    const timer = window.setTimeout(() => els.forEach((el) => io.observe(el)), delay);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return null;
}
