"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, ifFrozen } from "@/lib/gsap";

/**
 * Site-wide scroll motion, driven by data attributes so pages stay server
 * components:
 *
 *   data-anim="heading"  section headings: fade up on scroll
 *   data-anim="card"     package cards: staggered fade up on scroll
 *   data-count           stat numbers: count up when in view
 *
 * Each runs once. Re-runs on every route change (the layout persists).
 *
 * Before hydration, globals.css hides [data-anim] (html.js only, and only
 * without reduced motion) with a 2s CSS failsafe, so the content never flashes
 * in and back out. Once set up here, each element gets `.anim-ready` and GSAP's
 * inline styles take over. Reduced motion: nothing is hidden or animated.
 */
const EASE = "power3.out";

export default function MotionProvider() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const pick = (sel: string) => gsap.utils.toArray<HTMLElement>(sel);
        const heads = pick('[data-anim="heading"]');
        const cards = pick('[data-anim="card"]');
        const counts = pick("[data-count]");

        const fadeUp = (
          els: HTMLElement[],
          y: number,
          each: number,
          onEach?: (el: HTMLElement) => void
        ) => {
          if (!els.length) return;
          gsap.set(els, { opacity: 0, y });
          els.forEach((el) => el.classList.add("anim-ready"));
          const batched = ScrollTrigger.batch(els, {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: EASE,
                overwrite: true,
                stagger: {
                  each,
                  onStart(this: gsap.core.Tween) {
                    onEach?.(this.targets()[0] as HTMLElement);
                  },
                },
              }),
          });
          triggers.push(...batched);
        };

        // Every pending trigger, so the failsafe can cancel them: otherwise a
        // tab that was frozen would replay the animations once it wakes up.
        const triggers: ScrollTrigger[] = [];

        fadeUp(heads, 24, 0.08);
        // `.in` keeps the tier cards' CSS feature-list stagger working.
        fadeUp(cards, 16, 0.09, (el) => el.classList.add("in"));

        // Count-ups. The server renders the real value; it only drops to 0
        // here, and the restore() below puts it back on revert or failsafe.
        const restores: (() => void)[] = [];
        counts.forEach((el) => {
          const original = el.textContent ?? "";
          // Sanity preview: keep its invisible edit markers intact.
          if (/[\u200B-\u200D\uFEFF]/.test(original)) return;
          const m = original.match(/^(\D*)(\d+)([\s\S]*)$/);
          if (!m) return;
          const [, pre, num, post] = m;
          const target = Number(num);
          const state = { v: 0 };
          const render = () => (el.textContent = `${pre}${Math.round(state.v)}${post}`);
          const restore = () => (el.textContent = original);
          restores.push(restore);
          render();
          const trigger = ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () =>
              gsap.to(state, {
                v: target,
                duration: Math.min(1.6, 0.9 + target / 800),
                ease: "power2.out",
                onUpdate: render,
                onComplete: restore,
              }),
          });
          triggers.push(trigger);
        });

        const cancelFailsafe = ifFrozen(() => {
          triggers.forEach((t) => t.kill());
          gsap.set([...heads, ...cards], { clearProps: "opacity,transform" });
          cards.forEach((el) => el.classList.add("in"));
          restores.forEach((r) => r());
        });

        return () => {
          cancelFailsafe();
          restores.forEach((r) => r());
        };
      });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}
