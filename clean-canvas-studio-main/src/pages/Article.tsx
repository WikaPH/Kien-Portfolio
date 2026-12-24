import { useEffect, useMemo, useState, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, LinkSimple } from "@phosphor-icons/react";
import Seo from "@/components/Seo";
import { ArticleCard } from "@/components/kit/ArticleCard";
import { Img } from "@/components/kit/Img";
import { LaneIcon } from "@/components/writing/LaneIcon";
import { mdxComponents } from "@/components/writing/mdx";
import { SeriesList } from "@/components/writing/SeriesList";
import { articleBySlug, articles, formatDate, laneById, loadArticle, SERIES } from "@/data/writing";
import { articleMeta } from "@/lib/page-meta";
import { PERSON_ID, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

type MdxProps = { components?: Record<string, unknown> };
type Heading = { id: string; text: string };

const Avatar = ({ size }: { size: string }) => (
  <img src="/kien-cutout.webp" alt="" className={cn("shrink-0 rounded-full bg-neutral-100 object-cover object-top", size)} />
);

const CopyLink = ({ url }: { url: string }) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <button
      type="button"
      data-sfx="tap"
      onClick={() =>
        navigator.clipboard
          .writeText(url)
          .then(() => setState("copied"), () => setState("failed"))
          .finally(() => setTimeout(() => setState("idle"), 2000))
      }
      className="inline-flex min-h-[44px] min-w-[15ch] items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-medium text-ink"
    >
      {state === "copied" ? <Check /> : <LinkSimple />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy link"}</span>
    </button>
  );
};

/** Owns the "you are here" state, so scrolling never re-renders the article text. */
const Contents = ({ headings }: { headings: HTMLElement[] }) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(headings.filter((el) => el.getBoundingClientRect().top < 160).pop()?.id ?? "");
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  return (
    <ul className="border-l border-ink/10">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault();
              h.scrollIntoView();
            }}
            className={cn("no-scale -ml-px block border-l py-2 pl-4 text-[13px] leading-snug transition-colors hover:text-ink", active === h.id ? "border-ink font-medium text-ink" : "border-transparent text-ink/65")}
          >
            {h.textContent}
          </a>
        </li>
      ))}
    </ul>
  );
};

const Article = () => {
  const { slug = "" } = useParams();
  const meta = articleBySlug(slug);
  const [Body, setBody] = useState<ComponentType<MdxProps> | null>(null);
  const [body, setBodyEl] = useState<HTMLDivElement | null>(null);
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const content = useMemo(() => (Body ? <Body components={mdxComponents} /> : <div className="h-[60vh]" aria-busy="true" />), [Body]);

  useEffect(() => {
    let alive = true;
    setBody(null);
    if (meta) loadArticle(slug).then((m) => alive && setBody(() => m.default));
    return () => {
      alive = false;
    };
  }, [slug, meta]);

  useEffect(() => {
    setHeadings(body && Body ? [...body.querySelectorAll<HTMLElement>("h2[id]")] : []);
  }, [body, Body]);

  if (!meta) return <NotFound />;

  const inSeries = SERIES.parts.some((p) => p.slug === slug);
  const lane = laneById(meta.lane);
  const more = articles.filter((a) => a.slug !== slug && a.lane === meta.lane).slice(0, 3);
  const url = `${SITE_URL}/writing/${slug}`;

  return (
    <main className="relative z-10 bg-white pb-40 pt-28 md:pt-36">
      <Seo
        {...articleMeta(meta)}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.description,
          datePublished: meta.date,
          url,
          mainEntityOfPage: url,
          ...(meta.cover ? { image: `${SITE_URL}${meta.cover}` } : {}),
          author: { "@id": PERSON_ID, "@type": "Person", name: "Kien Serapio" },
          keywords: meta.tags.join(", "),
          ...(meta.originalUrl ? { sameAs: meta.originalUrl } : {}),
        }}
      />

      <div className="mx-auto max-w-[720px] px-6 sm:px-10 lg:grid lg:max-w-[1200px] lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-24">
        <aside className="lg:row-span-1">
          <div className="lg:sticky lg:top-28">
            <Link to={lane.id === "build" ? "/writing" : `/writing?lane=${lane.id}`} data-sfx="navigate" className="no-scale inline-flex min-h-[44px] items-center gap-2 text-sm text-ink/65 hover:text-ink">
              <ArrowLeft /> All writing
            </Link>
            {headings.length > 1 && (
              <nav aria-label="In this article" className="mt-6 hidden max-h-[calc(100vh-13rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] lg:block">
                <Contents headings={headings} />
              </nav>
            )}
          </div>
        </aside>

        <article className="min-w-0 max-w-[800px]">
          <header className="mt-6 lg:mt-0">
            <Link to={lane.id === "build" ? "/writing" : `/writing?lane=${lane.id}`} data-sfx="navigate" className="no-scale inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-medium text-ink">
              <LaneIcon lane={lane.id} className="h-4 w-4" />
              {lane.name}
            </Link>
            <h1 className="mt-5 font-hn text-[2.1rem] font-medium leading-[1.1] tracking-[-0.035em] text-ink md:text-5xl">{meta.title}</h1>
            <p className="mt-5 max-w-[60ch] text-lg font-normal leading-relaxed text-ink/65 md:text-xl">{meta.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-4">
              <div className="flex items-center gap-3">
                <Avatar size="h-11 w-11" />
                <div>
                  <Link to="/about" className="no-scale text-sm font-medium text-ink">Kien Serapio</Link>
                  <div className="text-sm text-ink/65">
                    {formatDate(meta.date)} · {meta.readingMinutes} min read
                  </div>
                </div>
              </div>
              <CopyLink url={url} />
            </div>
          </header>

          {meta.cover && (
            <figure className="mt-8">
              <Img src={meta.cover} alt={meta.coverAlt ?? ""} loading="eager" sizes="(min-width: 1024px) 800px, 92vw" className="w-full rounded-3xl bg-neutral-100" {...{ fetchpriority: "high" }} />
              {meta.coverCaption && <figcaption className="mt-3 text-sm text-ink/65">{meta.coverCaption}</figcaption>}
            </figure>
          )}

          {headings.length > 1 && (
            <details className="mt-8 rounded-xl border border-ink/10 px-5 py-1 lg:hidden">
              <summary className="flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-ink">In this article</summary>
              <div className="pb-4">
                <Contents headings={headings} />
              </div>
            </details>
          )}

          <div
            ref={setBodyEl}
            className="prose mt-10 max-w-none break-words font-hn text-[18px] leading-[1.7] text-ink/90 md:text-[19px] prose-headings:font-medium prose-headings:tracking-[-0.025em] prose-headings:text-ink prose-h2:mb-3 prose-h2:mt-12 prose-h2:text-[1.6em] prose-h2:leading-tight prose-h3:mb-2 prose-h3:mt-9 prose-h3:text-[1.25em] prose-p:text-ink/90 prose-a:font-normal prose-a:text-ink prose-a:underline prose-a:decoration-ink/35 prose-a:underline-offset-4 hover:prose-a:decoration-ink prose-strong:font-medium prose-strong:text-ink prose-blockquote:border-l-2 prose-blockquote:border-ink prose-blockquote:font-light prose-blockquote:not-italic prose-blockquote:text-ink/75 prose-li:text-ink/90 prose-hr:border-ink/10"
          >
            {content}
          </div>

          <footer className="mt-14">
            <ul className="flex flex-wrap gap-2" aria-label="Topics">
              {meta.tags.map((t) => (
                <li key={t} className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-sm text-ink/70">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-start gap-4 border-t border-ink/10 pt-8">
              <Avatar size="h-16 w-16" />
              <div>
                <div className="text-base font-medium text-ink">Written by Kien Serapio</div>
                <p className="mt-1 text-[15px] font-light leading-relaxed text-ink/65">Founder and CEO of Wika PH. Software developer and AI engineer.</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Link to="/about" className="inline-flex min-h-[44px] items-center rounded-full bg-ink px-5 text-sm font-medium text-white">About Kien</Link>
                  {meta.originalUrl && (
                    <a href={meta.originalUrl} target="_blank" rel="noreferrer" data-sfx="tap" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/15 px-5 text-sm font-medium text-ink">
                      Read on Medium <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {inSeries && <SeriesList current={slug} className="mt-10" />}
          </footer>
        </article>
      </div>

      {more.length > 0 && (
        <section className="mx-auto mt-24 max-w-[720px] px-6 sm:px-10 lg:max-w-[1200px]">
          <h2 className="border-t border-ink/10 pt-12 text-2xl font-medium tracking-[-0.03em] text-ink">More from {lane.name}</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-7">
            {more.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default Article;
