import type { PageMeta } from "./page-meta";
import { DEFAULT_OG_IMAGE, OG_IMAGE_ALT, absoluteUrl } from "./site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replaces exactly one match; a template that changed shape fails the build instead of shipping wrong tags. */
const swap = (html: string, re: RegExp, to: string) => {
  if ((html.match(new RegExp(re.source, "g")) ?? []).length !== 1) throw new Error(`route-html: expected one ${re}`);
  return html.replace(re, () => to);
};

const meta = (html: string, attr: "name" | "property", key: string, value: string) =>
  swap(html, new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`), `<meta ${attr}="${key}" content="${esc(value)}" />`);

const body = (html: string, title: string, description: string) =>
  swap(html, /<noscript>\s*<h1>[\s\S]*?<\/h1>/, `<noscript>\n      <h1>${esc(title)}</h1>\n      <p>${esc(description)}</p>`);

/** index.html with this route's own head tags. */
export const routeHtml = (template: string, p: PageMeta) => {
  const url = absoluteUrl(p.path);
  const image = p.image ?? DEFAULT_OG_IMAGE;
  const alt = p.imageAlt ?? OG_IMAGE_ALT;
  let h = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  h = swap(h, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${esc(url)}" />`);
  h = meta(h, "name", "description", p.description);
  h = meta(h, "property", "og:type", p.type ?? "website");
  h = meta(h, "property", "og:url", url);
  h = meta(h, "property", "og:title", p.title);
  h = meta(h, "property", "og:description", p.description);
  h = meta(h, "property", "og:image", image);
  h = meta(h, "property", "og:image:alt", alt);
  h = meta(h, "name", "twitter:title", p.title);
  h = meta(h, "name", "twitter:description", p.description);
  h = meta(h, "name", "twitter:image", image);
  h = meta(h, "name", "twitter:image:alt", alt);
  // The template states the size of the default share image only.
  if (image !== DEFAULT_OG_IMAGE) h = h.replace(/\s*<meta property="og:image:(?:width|height)" content="[^"]*"\s*\/?>/g, "");
  return body(h, p.title, p.description);
};

/** 404.html: Vercel serves it with status 404 and the app then draws its own not-found page. */
export const notFoundHtml = (template: string) => {
  const title = "Page not found — Kien Serapio";
  const text = "This page got lost in translation.";
  let h = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  h = swap(h, /\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "");
  h = meta(h, "name", "robots", "noindex, nofollow");
  h = meta(h, "name", "description", text);
  h = meta(h, "property", "og:title", title);
  h = meta(h, "property", "og:description", text);
  h = meta(h, "name", "twitter:title", title);
  h = meta(h, "name", "twitter:description", text);
  h = swap(h, /\s*<meta property="og:url" content="[^"]*"\s*\/?>/, "");
  return body(h, title, text);
};
