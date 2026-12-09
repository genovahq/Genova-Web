/**
 * The Genova Web team, shown on /about (#team) and in the homepage team strip.
 *
 * PHOTOS: drop a 4:5 portrait (about 800x1000, WebP) in /public/team/ and set
 * `photo` to its path, e.g. "/team/lawens.webp". That one line is the whole
 * swap. Until then the card shows a branded placeholder frame. Both photos get
 * the same crop and treatment (the frame enforces 4:5 with object-fit: cover).
 *
 * Tiles show photo, name and title only (no bios), by the user's choice.
 * No invented years in business, client counts or awards for anyone.
 */
export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  /** Path under /public, or null for the placeholder frame. */
  photo: string | null;
  alt: string;
};

export const team: TeamMember[] = [
  {
    slug: "lawens",
    name: "Lawens Joachim Jr",
    title: "Founder & Head of Growth",
    photo: "/team/lawens.webp",
    alt: "Lawens Joachim Jr, Founder & Head of Growth at Genova Web",
  },
  {
    slug: "dino",
    name: "Dino Mondesir",
    title: "Head of Content Production",
    photo: "/team/dino.webp",
    alt: "Dino Mondesir, Head of Content Production at Genova Web",
  },
];

/** "How we work", shown under the team cards on /about. */
export const howWeWork = [
  {
    title: "One team, start to finish.",
    body: "Ads, content and your website under one roof. One team, one point of contact, no juggling vendors.",
  },
  {
    title: "We answer fast.",
    body: "Replies within one business day, and with Lead Leak Fix, your leads get answered in seconds.",
  },
  {
    title: "You own everything.",
    body: "Ad accounts, landing pages and data stay yours.",
  },
];

export const strategyCallUrl = "https://cal.com/genovaweb/discovery";
