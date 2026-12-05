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
 * Watchdog: calls `fallback` (once) as soon as the browser stops delivering
 * animation frames, whether that's from the start or later on. Frames stop in
 * a background tab, in some headless renderers and in embedded webviews, and
 * often only after a few frames during load. Without frames, ScrollTrigger
 * never checks scroll positions and tweens never advance, so content would
 * stay parked at its hidden start state. Content visibility must never depend
 * on an animation.
 *
 * Checks once per `ms` that at least one real requestAnimationFrame callback
 * ran since the last check (cost: one rAF per second). gsap.ticker.frame is no
 * good here: GSAP falls back to a timer when frames stop, so its ticker keeps
 * counting while ScrollTrigger never fires.
 * Returns a cleanup function.
 */
export function ifFrozen(fallback: () => void, ms = 1000) {
  let ticked = false;
  let raf = 0;
  const tick = () => {
    ticked = true;
  };
  raf = window.requestAnimationFrame(tick);
  const id = window.setInterval(() => {
    if (!ticked) {
      stop();
      fallback();
      return;
    }
    ticked = false;
    raf = window.requestAnimationFrame(tick);
  }, ms);
  function stop() {
    window.clearInterval(id);
    window.cancelAnimationFrame(raf);
  }
  return stop;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
