/**
 * Head metadata for every public route, in one place. Pages pass it to <Seo>, and the build
 * (vite.config.ts, `route-html`) writes it into each route's own HTML file, so crawlers get the right
 * title and canonical before any JavaScript runs. A route missing here has no file and returns 404.
 */
import { answers, type Answer } from "@/data/answers";
import { mediaFor, projects, type Project } from "@/data/projects";
import { BIONOTE, SHORT_BIO } from "@/data/profile";
import { articles, type ArticleMeta } from "@/data/writing";
import { ABOUT_FAQS, HIRING_FAQS, OFFERS } from "@/data/services";
import { PERSON_ID, SITE_URL } from "@/lib/site";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  image?: string;
  imageAlt?: string;
  /** Structured data written into this page's HTML at build time. */
  ld?: Record<string, unknown>[];
  /** Page text for readers without JavaScript, which includes most AI crawlers. */
  text?: { h: string; p: string[] }[];
};

const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, "")}…`);

export const PAGES = {
  home: {
    title: "Kien Serapio | Wika PH Founder & AI Engineer in the Philippines",
    description:
      "Kien Serapio is the Founder & CEO of Wika PH, a PH100 Brightest Minds Under 30 honoree, and an AI engineer and software developer in the Philippines who builds AI products and custom software.",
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
  workWithMe: {
    title: "Work with me | Kien Serapio, AI engineer in the Philippines",
    description: "Hire Kien Serapio, Founder & CEO of Wika PH, to plan, build and support AI products and custom software. Start with a scoping sprint.",
    path: "/work-with-me",
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI product and custom software development",
        url: `${SITE_URL}/work-with-me`,
        provider: { "@id": PERSON_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Ways to start",
          itemListElement: OFFERS.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.name, description: o.blurb } })),
        },
      },
    ],
    text: [...OFFERS.map((o) => ({ h: o.name, p: [o.blurb, ...o.gets] })), ...HIRING_FAQS.slice(0, 5).map((f) => ({ h: f.q, p: [f.a] }))],
  },
  faq: {
    title: "Questions and answers | Kien Serapio",
    description: "What Kien Serapio builds, how projects are priced, how he keeps AI accurate, and how to invite him to speak.",
    path: "/faq",
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [...HIRING_FAQS, ...ABOUT_FAQS].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
    text: [...HIRING_FAQS, ...ABOUT_FAQS].map((f) => ({ h: f.q, p: [f.a] })),
  },
  pressKit: {
    title: "Press kit | Kien Serapio, Founder & CEO of Wika PH",
    description: "Bios, photos, facts, talk topics and press coverage of Kien Serapio, for journalists and event hosts.",
    path: "/press-kit",
    text: [
      { h: "Short bio", p: [SHORT_BIO] },
      { h: "Long bio", p: [BIONOTE] },
    ],
  },
} satisfies Record<string, PageMeta>;

export const answerMeta = (a: Answer): PageMeta => ({
  title: a.title,
  description: a.description,
  path: a.path,
  type: "article",
  text: [{ h: a.question, p: [a.short] }, ...a.sections.map((s) => ({ h: s.h, p: [...(s.p ? [s.p] : []), ...(s.list ?? [])] }))],
});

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

export const allPages = (): PageMeta[] => [...Object.values(PAGES), ...answers.map(answerMeta), ...projects.map(projectMeta), ...articles.map(articleMeta)];
