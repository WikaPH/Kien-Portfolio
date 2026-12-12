/**
 * Head metadata for every public route, in one place. Pages pass it to <Seo>, and the build
 * (vite.config.ts, `route-html`) writes it into each route's own HTML file, so crawlers get the right
 * title and canonical before any JavaScript runs. A route missing here has no file and returns 404.
 */
import { mediaFor, projects, type Project } from "@/data/projects";
import { articles, type ArticleMeta } from "@/data/writing";
import { SITE_URL } from "@/lib/site";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  image?: string;
  imageAlt?: string;
};

const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, "")}…`);

export const PAGES = {
  home: {
    title: "Kien Serapio — Founder of Wika PH, AI Engineer & Software Developer",
    description:
      "Kien Serapio is the Founder & CEO of Wika PH, a PH100 Brightest Minds Under 30 honoree, and an AI Engineer and Software Developer from Quezon City building offline AI, enterprise systems and apps used worldwide.",
    path: "/",
    type: "profile",
  },
  about: {
    title: "About — Kien Serapio",
    description:
      "Kien Leriss R. Serapio is the Founder & CEO of Wika PH, a PH100 Brightest Minds Under 30 honoree, and an AI Engineer & Software Developer from Quezon City, Philippines.",
    path: "/about",
    type: "profile",
  },
  work: {
    title: "Work — Kien Serapio",
    description:
      "Products by Kien Serapio: Wika PH, Dialecto, ATLAS, EverythingOS, OneTUP and more. AI systems, client work and community platforms, with the impact behind each.",
    path: "/work",
  },
  events: {
    title: "Speaking & Events — Kien Serapio",
    description:
      "Talks, hackathon judging and events by Kien Serapio, Founder & CEO of Wika PH: AI, Philippine languages, and building products as a young founder. Invite him to speak.",
    path: "/events",
  },
  awards: {
    title: "Awards — Kien Serapio",
    description:
      "Awards and recognition of Kien Serapio: StellarPH PH100 Brightest Minds Under 30, 1st Runner-Up at Developer Camp Manila 2026, 1st Place at Founders Live Manila and Silver at StartUp QC 2026.",
    path: "/awards",
  },
  writing: {
    title: "Writing — Kien Serapio",
    description: "Essays by Kien Serapio on AI, software craft, startups and building products for the Philippines.",
    path: "/writing",
  },
} satisfies Record<string, PageMeta>;

export const projectMeta = (p: Project): PageMeta => {
  const m = mediaFor(p.slug);
  const cover = m.cover ?? m.images[0]?.src;
  return {
    title: clip(`${p.name} — Kien Serapio`, 60),
    description: clip(`${p.tagline} ${p.problem}`, 155),
    path: `/work/${p.slug}`,
    type: "article",
    image: cover ? `${SITE_URL}${cover}` : undefined,
    imageAlt: `${p.name}: ${p.tagline}`,
  };
};

export const articleMeta = (a: ArticleMeta): PageMeta => ({
  title: `${a.title} — Kien Serapio`,
  description: a.description,
  path: `/writing/${a.slug}`,
  type: "article",
  image: a.cover ? `${SITE_URL}${a.cover}` : undefined,
  imageAlt: a.coverAlt,
});

export const allPages = (): PageMeta[] => [...Object.values(PAGES), ...projects.map(projectMeta), ...articles.map(articleMeta)];
