/**
 * Articles live as MDX in src/content/writing/<slug>.mdx. Frontmatter is read
 * eagerly (it's tiny); article bodies are code-split and load on demand.
 *
 * To publish: add a new .mdx file with the same frontmatter shape. Cross-post
 * to Medium with "Import a story" so Medium's canonical points back here.
 */
import type { ComponentType } from "react";
import index from "virtual:writing-index";

/** Kien's three writing lanes. Frontmatter `lane: "essays"` or `lane: "films"`; no `lane` means Build Notes. */
export const LANES = [
  { id: "build", name: "Build Notes", description: "AI, design, software and founding, written while the work is fresh." },
  { id: "essays", name: "Uncaught Thoughts", description: "Questions about people, society and life: the thoughts that slipped past the filter." },
  { id: "films", name: "Decompiled", description: "Film reviews that take a film apart to find its message." },
] as const;

export type LaneId = (typeof LANES)[number]["id"];

export const laneById = (id?: string | null) => LANES.find((l) => l.id === id) ?? LANES[0];

export type ArticleMeta = {
  lane: LaneId;
  slug: string;
  title: string;
  description: string;
  date: string;
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
  tags: string[];
  readingMinutes: number;
  originalUrl?: string;
};

const bodies = import.meta.glob<{ default: ComponentType<{ components?: Record<string, unknown> }> }>(
  "../content/writing/*.mdx",
);

const slugOf = (path: string) => path.split("/").pop()!.replace(/\.mdx$/, "");

export const articles: ArticleMeta[] = (index as ArticleMeta[])
  .map((a) => ({ ...a, lane: laneById(a.lane).id, title: a.title.replace(/\.$/, "") }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

/** Lanes with at least one post. An empty lane stays off the site until its first article is added. */
export const OPEN_LANES = LANES.filter((l) => articles.some((a) => a.lane === l.id));

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

export const loadArticle = (slug: string) => {
  const entry = Object.entries(bodies).find(([path]) => slugOf(path) === slug);
  return entry ? entry[1]() : Promise.reject(new Error(`No article: ${slug}`));
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Reading order for linked posts, as each article describes itself. */
export const SERIES = {
  name: "DEVCON Jumpstart",
  parts: [
    { slug: "inside-devcon-jumpstart-internship", label: "1" },
    { slug: "5-projects-devcon-intern", label: "2" },
    { slug: "ai-wont-make-you-obsolete", label: "3" },
    { slug: "building-the-wrong-way", label: "+" },
  ],
};
