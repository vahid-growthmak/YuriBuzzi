"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Global Lenis smooth-scroll tuned for a weighted, premium glide
 * (continuous lerp smoothing rather than tight wheel tracking).
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.085, // lower = smoother, heavier glide
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.4,
    });

    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
