"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import styles from "@/components/home/home.module.css";

/**
 * Soft purple glow behind the homepage hero. The glow itself is plain CSS (so
 * it's there without JS or with reduced motion); GSAP only drifts it slowly.
 * Transform-only, so no layout or paint cost beyond compositing, and it pauses
 * once the hero scrolls out of view.
 */
export default function HeroGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const [a, b] = gsap.utils.toArray<HTMLElement>(root.children);
        const drift = { repeat: -1, yoyo: true, ease: "sine.inOut" } as const;
        const tl = gsap.timeline();
        tl.to(a, { xPercent: -14, yPercent: 10, scale: 1.08, duration: 16, ...drift }, 0);
        tl.to(b, { xPercent: 18, yPercent: -8, scale: 0.94, duration: 19, ...drift }, 0);

        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={styles.heroGlow} aria-hidden="true">
      <span className={styles.glowA} />
      <span className={styles.glowB} />
    </div>
  );
}
