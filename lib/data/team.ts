/**
 * The Genova Web team, shown on /about (#team) and in the homepage team strip.
 *
 * PHOTOS: drop a 4:5 portrait (about 800x1000, WebP) in /public/team/ and set
 * `photo` to its path, e.g. "/team/lawens.webp". That one line is the whole
 * swap. Until then the card shows a branded placeholder frame. Both photos get
 * the same crop and treatment (the frame enforces 4:5 with object-fit: cover).
 *
 * HONESTY: use only what's written here. No invented years in business,
 * client counts or awards for anyone.
 */
export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  /** One line: what this person owns. */
  focus: string;
  bio: string;
  /** Path under /public, or null for the placeholder frame. */
  photo: string | null;
  alt: string;
};

export const team: TeamMember[] = [
  {
    slug: "lawens",
    name: "Lawens Joachim Jr",
    title: "Founder & Head of Growth",
    focus: "Ads, strategy and the systems that turn leads into booked jobs",
    bio: "Lawens founded Genova to give Florida service businesses marketing that actually books jobs. When he's not running ads, he's ranking Marvel movies and defending his list like it's a client's ad budget.",
    photo: null,
    alt: "Lawens Joachim Jr, Founder & Head of Growth at Genova Web",
  },
  {
    slug: "dino",
    name: "Dino Mondesi",
    title: "Head of Content Production",
    focus: "Video, photo & FAA-licensed drone",
    // TODO before going live: Dino must confirm this bio.
    bio: "Dino runs every camera on a Genova shoot: short-form video, photos and FAA-licensed drone footage. He's shot for businesses across Central Florida and knows how to make any job site look good on camera.",
    photo: null,
    alt: "Dino Mondesi, Head of Content Production at Genova Web",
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
