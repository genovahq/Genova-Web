"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { menuGroups, topLinks, navCta, type MenuGroup } from "@/lib/menu";
import { Phone } from "./Icons";
import Wordmark from "./Wordmark";

/*
 * Floating pill nav: Marketing ▾ · Websites ▾ · Industries ▾ · Work · Pricing ·
 * About · Contact, a phone icon and the CTA. Slides away while scrolling down
 * and returns on any scroll up. One dropdown open at a time.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile overlay
  const [menuId, setMenuId] = useState<string | null>(null); // desktop dropdown
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mmGroup, setMmGroup] = useState<string | null>(null); // open phone accordion
  const linksRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastY = useRef(0);
  const menusOpen = useRef(false);
  menusOpen.current = open || menuId !== null;

  // Close every menu on navigation.
  useEffect(() => {
    setOpen(false);
    setMenuId(null);
    setMmGroup(null);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      setScrolled(y > 24);
      if (y < 140 || menusOpen.current) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6) lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Dropdown: Escape returns focus to its trigger; clicking outside closes it.
  useEffect(() => {
    if (!menuId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        btnRefs.current[menuId]?.focus();
        setMenuId(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (linksRef.current && !linksRef.current.contains(e.target as Node)) setMenuId(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menuId]);

  const hoverOpen = (id: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuId(id);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setMenuId(null), 160);
  };
  const onGroupBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenuId(null);
  };

  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const groupActive = (g: MenuGroup) =>
    g.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));

  let i = 0; // stagger index for the mobile overlay
  const stagger = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <>
      <nav
        className="nav"
        data-scrolled={scrolled}
        data-hidden={hidden && !open && !menuId}
        aria-label="Main"
        onFocus={() => setHidden(false)}
      >
        <Link href="/" className="wordmark" aria-label="Genova Web home">
          <Wordmark />
        </Link>

        <div className="nav-links" ref={linksRef}>
          {menuGroups.map((g) => (
            <div
              key={g.id}
              className="nav-svc"
              onPointerEnter={hoverOpen(g.id)}
              onPointerLeave={hoverClose}
              onBlur={onGroupBlur}
            >
              <button
                type="button"
                ref={(el) => {
                  btnRefs.current[g.id] = el;
                }}
                className="nav-svc-btn"
                aria-expanded={menuId === g.id}
                aria-controls={`menu-${g.id}`}
                data-current={groupActive(g) || undefined}
                onClick={() => setMenuId((v) => (v === g.id ? null : g.id))}
              >
                {g.label}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>

              <div className="nav-panel nav-panel-one" id={`menu-${g.id}`} hidden={menuId !== g.id}>
                <div className="nav-panel-col">
                  <span className="nav-panel-label">{g.label}</span>
                  {g.chips ? (
                    <ul className="nav-panel-chips">
                      {g.items.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul>
                      {g.items.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            className="nav-panel-item"
                            aria-current={isCurrent(s.href) ? "page" : undefined}
                          >
                            <span>{s.label}</span>
                            <small>{s.note}</small>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {g.extra && (
                    <ul className="nav-panel-extra">
                      {g.extra.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href}>
                            {l.label} <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}

          {topLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a href={site.phoneHref} className="nav-phone" aria-label={`Call Genova Web at ${site.phone}`}>
          <Phone />
          <span className="nav-phone-tip" aria-hidden="true">
            {site.phone}
          </span>
        </a>

        <Link href={navCta.href} className="nav-cta">
          {navCta.label}
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => {
            // Opening: start with the current page's group expanded.
            if (!open) setMmGroup(menuGroups.find(groupActive)?.id ?? null);
            setOpen((v) => !v);
          }}
        >
          <span />
        </button>
      </nav>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <div className="mobile-menu-scroll">
            {menuGroups.map((g) => {
              const expanded = mmGroup === g.id;
              return (
                <div className="mm-group" key={g.id}>
                  <button
                    type="button"
                    className="mm-acc-btn"
                    style={stagger()}
                    aria-expanded={expanded}
                    aria-controls={`mm-${g.id}`}
                    data-current={groupActive(g) || undefined}
                    onClick={() => setMmGroup(expanded ? null : g.id)}
                  >
                    {g.label}
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <div className="mm-acc-panel" id={`mm-${g.id}`} hidden={!expanded}>
                    {g.chips ? (
                      <div className="mm-chips">
                        {g.items.map((l) => (
                          <Link key={l.href} href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      g.items.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="mm-item"
                          aria-current={isCurrent(s.href) ? "page" : undefined}
                        >
                          {s.label}
                        </Link>
                      ))
                    )}
                    {g.extra && (
                      <div className="mm-extra">
                        {g.extra.map((l) => (
                          <Link key={l.href} href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                            {l.label} <span aria-hidden="true">→</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="mm-pages">
              {topLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={stagger()}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mm-actions">
            <Link href={navCta.href} className="menu-cta">
              Free Lead Leak Audit
            </Link>
            <a href={site.phoneHref} className="mm-call">
              <Phone /> {site.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
