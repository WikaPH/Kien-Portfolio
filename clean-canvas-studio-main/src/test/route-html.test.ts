import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { notFoundHtml, routeHtml } from "@/lib/route-html";

const template = readFileSync("index.html", "utf8");
const page = { title: 'A "B" & C', description: "One <two> $& three", path: "/work/x", type: "article" as const, image: "https://www.kienserapio.com/x.webp", imageAlt: "Alt" };
const doc = (html: string) => new DOMParser().parseFromString(html, "text/html");

describe("routeHtml", () => {
  it("gives a route its own title, canonical and share tags, escaped", () => {
    const d = doc(routeHtml(template, page));
    expect(d.title).toBe(page.title);
    expect([...d.querySelectorAll("link[rel=canonical]")].map((l) => l.getAttribute("href"))).toEqual(["https://www.kienserapio.com/work/x"]);
    const c = (sel: string) => d.querySelector(sel)?.getAttribute("content");
    expect(c('meta[name="description"]')).toBe(page.description);
    expect(c('meta[property="og:url"]')).toBe("https://www.kienserapio.com/work/x");
    expect(c('meta[property="og:image"]')).toBe(page.image);
    expect(c('meta[property="og:image:width"]')).toBeUndefined();
    expect(c('meta[name="robots"]')).toContain("index, follow");
  });

  it("fails when the template loses a tag", () => {
    expect(() => routeHtml(template.replace(/<title>.*<\/title>/, ""), page)).toThrow(/expected one/);
  });
});

it("notFoundHtml is noindex with no canonical", () => {
  const d = doc(notFoundHtml(template));
  expect(d.querySelector("link[rel=canonical]")).toBeNull();
  expect(d.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, nofollow");
  expect(d.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe("Page not found — Kien Serapio");
  expect(d.querySelector('meta[property="og:url"]')).toBeNull();
});
