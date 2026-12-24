/**
 * Build only (vite.config.ts, `route-html`): page text and structured data for crawlers, and the list of every page.
 * Never import this from a component, it would put all of it in the visitor's download.
 */
import { answers } from "@/data/answers";
import { CLIENT_WORK, RESULTS, TEAMS } from "@/data/clients";
import { BIONOTE, experiences, LINK_CARDS, ONLINE, PROFILES } from "@/data/profile";
import { projectBySlug, projects } from "@/data/projects";
import { ALL_FAQS, OFFERS } from "@/data/services";
import { COMMUNITY, STORY } from "@/data/story";
import { articles } from "@/data/writing";
import { answerMeta, articleMeta, PAGES, projectMeta, type PageMeta } from "@/lib/page-meta";
import { PERSON_ID, SITE_URL } from "@/lib/site";

/** A page about Kien himself; the Person it points to is in index.html, so every route carries it. */
const profilePage = (path: string, name: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  mainEntity: { "@id": PERSON_ID },
});

const EXTRA: { [K in keyof typeof PAGES]?: Pick<PageMeta, "ld" | "text"> } = {
  about: {
    ld: [profilePage("/about", "About Kien Serapio")],
    text: [
      { h: "Who is Kien?", p: [BIONOTE] },
      { h: "Find me online", p: [ONLINE, ...PROFILES.map((l) => `${l.site}: ${l.handle}`)] },
      { h: "My story", p: STORY },
      { h: "Experience", p: experiences.map((e) => `${e.role}, ${e.company} (${e.date}). ${e.bullets.join(" ")}`) },
      { h: "Community", p: COMMUNITY },
    ],
  },
  links: {
    ld: [profilePage("/links", "Kien Serapio’s social profiles")],
    text: [{ h: "Links", p: LINK_CARDS.map((l) => `${l.site}: ${l.name}, ${l.handle} (${l.href})`) }],
  },
  contact: {
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: `${SITE_URL}/contact`,
        name: "Contact Kien Serapio",
        about: { "@id": PERSON_ID },
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI product and custom software development",
        url: `${SITE_URL}/contact`,
        provider: { "@id": PERSON_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Ways to start",
          itemListElement: OFFERS.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.name, description: o.blurb } })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        url: `${SITE_URL}/contact#faqs`,
        mainEntity: ALL_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
    text: [
      { h: "Results", p: RESULTS.map((r) => `${r.company}: ${r.value.toLocaleString("en-US")}${r.suffix ?? ""} ${r.label}`) },
      {
        h: "Companies I’ve worked with, and what I built for them",
        p: [...CLIENT_WORK.map((c) => `${projectBySlug(c.slug)!.name}: ${c.built}`), ...TEAMS.map((t) => `${t.company}: ${t.built}`)],
      },
      ...OFFERS.map((o) => ({ h: o.name, p: [o.blurb, ...o.gets] })),
      ...ALL_FAQS.map((f) => ({ h: f.q, p: f.help ? [f.a, `How I can help: ${f.help}`] : [f.a] })),
    ],
  },
};

export const allPages = (): PageMeta[] => [
  ...Object.entries(PAGES).map(([k, p]) => ({ ...p, ...EXTRA[k as keyof typeof PAGES] })),
  ...answers.map(answerMeta),
  ...projects.map(projectMeta),
  ...articles.map(articleMeta),
];
