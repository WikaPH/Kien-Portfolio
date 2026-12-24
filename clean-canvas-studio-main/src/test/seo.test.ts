import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { PROFILES } from "@/data/profile";
import { PAGES } from "@/lib/page-meta";
import { allPages } from "@/lib/page-text";
import { routeHtml } from "@/lib/route-html";

// Articles come from a build plugin that tests do not run.
vi.mock("@/data/writing", () => ({ articles: [] }));

const template = readFileSync("index.html", "utf8");
const doc = (html: string) => new DOMParser().parseFromString(html, "text/html");
const ld = (html: string) => [...doc(html).querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent ?? ""));
const person = ld(template)[0]["@graph"].find((n: { "@type": string }) => n["@type"] === "Person");
const page = (path: string) => allPages().find((p) => p.path === path)!;

describe("who Kien is, for search engines", () => {
  it("names every profile and handle in index.html", () => {
    for (const p of PROFILES) {
      expect(person.sameAs).toContain(p.href);
      expect(person.alternateName).toContain(p.handle.replace(/^(@|in\/)/, ""));
      expect(template).toContain(`<a rel="me" href="${p.href}">`);
    }
    expect(person.alternateName).toContain("Kien");
  });

  it("marks only the pages about Kien as profile pages, once each", () => {
    const profilePages = (path: string) => ld(routeHtml(template, page(path))).flatMap((o) => o["@graph"] ?? [o]).filter((o) => o["@type"] === "ProfilePage").map((o) => o.url);
    expect(profilePages("/")).toEqual(["https://www.kienserapio.com/"]);
    expect(profilePages("/about")).toEqual(["https://www.kienserapio.com/about"]);
    expect(profilePages("/links")).toEqual(["https://www.kienserapio.com/links"]);
    expect(profilePages("/work")).toEqual([]);
  });

  it("keeps the main titles and descriptions short enough to show in full", () => {
    for (const p of [PAGES.home, PAGES.about, PAGES.links]) {
      expect(p.title.length, p.path).toBeLessThanOrEqual(60);
      expect(p.description.length, p.path).toBeLessThanOrEqual(160);
    }
  });
});
