"use client";

/**
 * The one place GSAP plugins are registered. Every motion component imports
 * gsap from here (never from "gsap" directly), so ScrollTrigger and SplitText
 * are registered exactly once, before anything uses them.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Animations only run inside gsap.matchMedia(MOTION_OK). Reduced motion = none. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Calls `fallback` if the GSAP ticker hasn't moved after `ms`. That happens when
 * requestAnimationFrame is suspended (a page opened in a background tab, a
 * headless renderer), which would otherwise leave content parked at its hidden
 * start state. Content visibility must never depend on an animation.
 * Returns a cleanup function.
 */
export function ifFrozen(fallback: () => void, ms = 1500) {
  const start = gsap.ticker.frame;
  const id = window.setTimeout(() => {
    if (gsap.ticker.frame - start < 3) fallback();
  }, ms);
  return () => window.clearTimeout(id);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
