"use client";

import { useEffect } from "react";

/**
 * Nova, the website chatbot (n8n workflow "Nova | Website Chatbot").
 *
 * The widget comes from the CDN, locked to one version so an update can't reach
 * the site untested (to upgrade, change VERSION and check the chat). It is fetched
 * only once the page has finished loading and the browser is idle, so it never
 * competes with the page itself. If the CDN is down the site simply has no
 * chat bubble. Colors, font and sizes live in globals.css ("Nova chat").
 *
 * The chat URL is public by design: the visitor's browser talks to it directly,
 * and the workflow only accepts this site's addresses (Allowed Origins).
 */
const VERSION = "2.7.5";
const CDN = `https://cdn.jsdelivr.net/npm/@n8n/chat@${VERSION}/dist`;
const WEBHOOK_URL =
  "https://genovahq.app.n8n.cloud/webhook/9bf67dc2-a77c-48d7-b31f-ccaacc869749/chat";

type ChatApp = { unmount: () => void };
type ChatModule = { createChat: (options: Record<string, unknown>) => ChatApp };

function loadStyles() {
  return new Promise<void>((resolve, reject) => {
    const existing = document.getElementById("nova-chat-css") as HTMLLinkElement | null;
    if (existing?.sheet) return resolve();
    const link = existing ?? document.createElement("link");
    link.addEventListener("load", () => resolve(), { once: true });
    link.addEventListener("error", () => reject(new Error("Chat styles failed to load")), { once: true });
    if (!existing) {
      link.id = "nova-chat-css";
      link.rel = "stylesheet";
      link.href = `${CDN}/style.css`;
      document.head.append(link);
    }
  });
}

/**
 * The package's bubble is a plain <div> and its title an <h1>. This makes the
 * bubble work with a keyboard and screen reader, keeps one h1 per page, and
 * records open/closed on the container for globals.css.
 */
function makeAccessible(root: HTMLElement) {
  const toggle = root.querySelector<HTMLElement>(".chat-window-toggle");
  const panel = root.querySelector<HTMLElement>(".chat-window");
  if (!toggle || !panel) return () => {};

  const title = root.querySelector(".chat-heading h1");
  title?.setAttribute("role", "heading");
  title?.setAttribute("aria-level", "2");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Chat with Nova");
  toggle.setAttribute("role", "button");
  toggle.tabIndex = 0;

  const isOpen = () => panel.style.display !== "none";
  const sync = () => {
    const open = isOpen();
    root.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close chat" : "Chat with Nova");
  };
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(panel, { attributes: true, attributeFilter: ["style"] });

  const onKey = (e: KeyboardEvent) => {
    if (e.target === toggle && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      toggle.click();
    } else if (e.key === "Escape" && isOpen()) {
      toggle.click();
      toggle.focus();
    }
  };
  root.addEventListener("keydown", onKey);
  return () => {
    observer.disconnect();
    root.removeEventListener("keydown", onKey);
  };
}

export default function NovaChat() {
  useEffect(() => {
    let cancelled = false;
    let app: ChatApp | undefined;
    let cleanup = () => {};
    let idle: number | undefined;
    let timer: number | undefined;

    const start = async () => {
      try {
        // The bundler must leave this import alone: it is fetched by the browser.
        const src = `${CDN}/chat.bundle.es.js`;
        const [{ createChat }] = await Promise.all([
          import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src) as Promise<ChatModule>,
          loadStyles(),
        ]);
        const root = document.getElementById("n8n-chat");
        if (cancelled || !root) return;
        app = createChat({
          webhookUrl: WEBHOOK_URL,
          target: "#n8n-chat",
          mode: "window",
          showWelcomeScreen: false,
          // The workflow streams its replies and doesn't store past sessions.
          enableStreaming: true,
          loadPreviousSession: false,
          initialMessages: [
            "Hey! I'm Nova 👋",
            "Ask me anything about our websites, marketing, pricing, or how to get started.",
          ],
          i18n: {
            en: {
              title: "Need help? Ask Nova",
              subtitle: "Answers in seconds, 24/7",
              inputPlaceholder: "Ask Nova anything…",
            },
          },
        });
        cleanup = makeAccessible(root);
      } catch (error) {
        console.warn("[nova] Chat didn't load", error);
      }
    };

    const whenIdle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => void start(), { timeout: 4000 });
      } else {
        timer = window.setTimeout(() => void start(), 1500);
      }
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
      cleanup();
      app?.unmount();
    };
  }, []);

  return <div id="n8n-chat" />;
}
