import { Link } from "react-router-dom";
import { articleBySlug, SERIES } from "@/data/writing";
import { cn } from "@/lib/utils";

/** The series in reading order; `current` marks where the reader is. */
export const SeriesList = ({ current, className }: { current?: string; className?: string }) => (
  <section aria-label={`${SERIES.name} series`} className={cn("rounded-3xl border border-ink/10 bg-white/75 p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.25)] backdrop-blur-md", className)}>
    <h2 className="text-base font-medium tracking-[-0.02em] text-ink">{SERIES.name} series</h2>
    <ol className="mt-3">
      {SERIES.parts.map(({ slug, label }) => {
        const a = articleBySlug(slug);
        if (!a) return null;
        const here = slug === current;
        return (
          <li key={slug} className="border-t border-ink/10">
            <Link to={`/writing/${slug}`} aria-current={here ? "page" : undefined} data-sfx="navigate" className="no-scale group flex min-h-[44px] items-start gap-3 py-3">
              <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs", here ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/60")}>{label}</span>
              <span className={cn("text-sm leading-snug transition-colors group-hover:text-ink", here ? "font-medium text-ink" : "text-ink/70")}>{a.title}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  </section>
);
