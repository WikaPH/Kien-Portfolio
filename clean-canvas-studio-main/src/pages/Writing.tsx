import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import Seo from "@/components/Seo";
import { Reveal } from "@/components/fx/Reveal";
import { LaneIcon } from "@/components/writing/LaneIcon";
import { LaneTabs } from "@/components/writing/LaneTabs";
import { Photo } from "@/components/kit/Photo";
import { SeriesList } from "@/components/writing/SeriesList";
import { articles, formatDate, laneById, SERIES, type ArticleMeta, type LaneId } from "@/data/writing";
import { LINKS } from "@/data/profile";
import { PAGES } from "@/lib/page-meta";
import { PERSON_ID, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/writing#blog`,
  name: "Writing by Kien Serapio",
  url: `${SITE_URL}/writing`,
  author: { "@id": PERSON_ID },
  blogPost: articles.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    url: `${SITE_URL}/writing/${a.slug}`,
    ...(a.cover ? { image: `${SITE_URL}${a.cover}` } : {}),
    author: { "@id": PERSON_ID },
  })),
};

const Meta = ({ a }: { a: ArticleMeta }) => (
  <div className="text-xs text-ink/55">
    {formatDate(a.date)} · {a.readingMinutes} min read
  </div>
);

const Row = ({ a }: { a: ArticleMeta }) => (
  <Link to={`/writing/${a.slug}`} data-sfx="navigate" className="no-scale group grid grid-cols-[96px_minmax(0,1fr)] items-start gap-4 py-7 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-7">
    <Photo src={a.cover} alt={a.coverAlt ?? a.title} ratio="3/2" className="rounded-xl" />
    <div>
      <h3 className="text-lg font-medium leading-snug tracking-[-0.025em] text-ink transition-opacity group-hover:opacity-65 sm:text-2xl">{a.title}</h3>
      <p className="mt-2 hidden text-[15px] leading-relaxed text-ink/60 sm:line-clamp-2">{a.description}</p>
      <div className="mt-2 sm:mt-3">
        <Meta a={a} />
      </div>
    </div>
  </Link>
);

const LanePosts = ({ lane }: { lane: LaneId }) => {
  const [topic, setTopic] = useState<string | null>(null);
  const posts = articles.filter((a) => a.lane === lane);
  const [lead, ...rest] = posts;

  if (!lead)
    return (
      <div className="mt-10 rounded-3xl border border-ink/10 bg-white/75 px-6 py-16 backdrop-blur-md sm:px-10">
        <LaneIcon lane={lane} className="h-9 w-9 text-ink" />
        <h2 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-ink">Nothing here yet</h2>
        <p className="mt-2 max-w-[44ch] text-base font-normal leading-relaxed text-ink/65">{laneById(lane).empty}</p>
      </div>
    );

  /** Tags used by at least two posts; a one-post filter is just a link. */
  const topics = [...new Set(posts.flatMap((a) => a.tags))].filter((t) => posts.filter((a) => a.tags.includes(t)).length > 1);
  const list = topic ? posts.filter((a) => a.tags.includes(topic)) : rest;
  const hasSeries = SERIES.parts.some((p) => posts.some((a) => a.slug === p.slug));

  return (
    <>
      <Reveal className="mt-10">
        <Link to={`/writing/${lead.slug}`} data-sfx="navigate" className="no-scale group grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <Photo src={lead.cover} alt={lead.coverAlt ?? lead.title} ratio="16/10" priority sizes="(min-width: 1024px) 660px, 92vw" className="rounded-3xl lg:col-span-7" />
          <div className="lg:col-span-5">
            <Meta a={lead} />
            <h2 className="mt-3 text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-ink transition-opacity group-hover:opacity-65 md:text-[2.6rem]">{lead.title}</h2>
            <p className="mt-4 max-w-[44ch] text-base font-normal leading-relaxed text-ink/70">{lead.description}</p>
            <span className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-ink px-6 text-sm font-medium text-white">Read article</span>
          </div>
        </Link>
      </Reveal>

      {rest.length > 0 && (
        <div className="mt-16 grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-12">
          <div className={hasSeries ? "lg:col-span-8" : "lg:col-span-12"}>
            {topics.length > 0 && (
              <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
                {[null, ...topics].map((t) => (
                  <button
                    key={t ?? "all"}
                    type="button"
                    aria-pressed={topic === t}
                    onClick={() => setTopic(t)}
                    data-sfx="tap"
                    className={cn("min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors", topic === t ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/70")}
                  >
                    {t ?? "Latest"}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-3 divide-y divide-ink/10">
              {list.map((a) => (
                <Row key={a.slug} a={a} />
              ))}
            </div>
          </div>
          {hasSeries && (
            <aside className="lg:col-span-4">
              <SeriesList className="lg:sticky lg:top-28" />
            </aside>
          )}
        </div>
      )}
    </>
  );
};

const Writing = () => {
  const [params, setParams] = useSearchParams();
  const lane = laneById(params.get("lane"));

  return (
    <main className="relative z-10 mx-auto max-w-[1200px] px-6 pb-40 pt-28 sm:px-10 md:pt-36">
      <Seo {...PAGES.writing} jsonLd={JSON_LD} />

      <LaneTabs value={lane.id} onChange={(id) => setParams(id === "build" ? {} : { lane: id }, { replace: true })} />

      <div key={lane.id} id="lane-panel" role="tabpanel" aria-labelledby={`lane-tab-${lane.id}`} className="animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none">
        <header className="mt-10 flex min-h-[124px] flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-8">
          <div>
            <h1 className="font-hn text-4xl font-medium leading-none tracking-[-0.045em] text-ink sm:text-6xl">{lane.name}</h1>
            <p className="mt-3 max-w-[52ch] text-base font-normal leading-relaxed text-ink/65">{lane.description}</p>
          </div>
          {lane.id === "build" && (
            <a href={LINKS.medium} target="_blank" rel="noreferrer" data-sfx="tap" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-5 text-sm font-medium text-ink">
              Also on Medium <ArrowUpRight />
            </a>
          )}
        </header>
        <LanePosts lane={lane.id} />
      </div>
    </main>
  );
};

export default Writing;
