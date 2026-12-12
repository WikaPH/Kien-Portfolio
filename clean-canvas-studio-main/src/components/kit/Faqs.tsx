import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRightIcon, PlusIcon } from "@phosphor-icons/react";
import type { Faq } from "@/data/services";
import { cn } from "@/lib/utils";

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2";

/** One question. The answer stays in the page while closed, so search engines can read it. */
const Item = ({ f, startOpen }: { f: Faq; startOpen: boolean }) => {
  const [open, setOpen] = useState(startOpen);
  const id = useId();
  return (
    <li>
      <h3>
        <button
          type="button"
          id={`${id}q`}
          aria-expanded={open}
          aria-controls={`${id}a`}
          onClick={() => setOpen((o) => !o)}
          data-sfx="tap"
          className={cn("no-scale group flex min-h-16 w-full items-center justify-between gap-6 rounded-lg py-5 text-left font-hn text-lg font-medium leading-snug tracking-[-0.02em] text-ink sm:text-xl", FOCUS)}
        >
          {f.q}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white/70 transition-[border-color] duration-200 group-hover:border-ink/50">
            <PlusIcon size={16} aria-hidden className={cn("transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", open && "rotate-45")} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}a`}
        role="region"
        aria-labelledby={`${id}q`}
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
          open ? "visible grid-rows-[1fr] opacity-100 duration-300" : "invisible grid-rows-[0fr] opacity-0 duration-200",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="max-w-[62ch] pb-7 pr-12 leading-relaxed text-ink/70">
            <p>{f.a}</p>
            {f.help && (
              <p className="mt-4">
                <span className="font-medium text-ink">How I can help:</span> {f.help}
              </p>
            )}
            {f.link && (
              <Link to={f.link.to} data-sfx="navigate" className={cn("no-scale group mt-2 flex min-h-11 w-fit items-center gap-2 rounded-lg font-medium text-ink", FOCUS)}>
                {f.link.label}
                <ArrowRightIcon size={16} aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

/** Questions by topic: pick a topic, then open the ones you want. */
const Faqs = ({ groups }: { groups: { id: string; title: string; items: Faq[] }[] }) => {
  const [topic, setTopic] = useState(groups[0].id);
  const tabs = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent) => {
    const i = groups.findIndex((g) => g.id === topic);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: groups.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + groups.length) % groups.length;
    setTopic(groups[next].id);
    (tabs.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div>
      <div ref={tabs} role="tablist" aria-label="Topics" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {groups.map((g) => {
          const on = g.id === topic;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`faq-tab-${g.id}`}
              aria-selected={on}
              aria-controls={`faq-${g.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setTopic(g.id)}
              data-sfx="tap"
              className={cn(
                "no-scale relative min-h-11 rounded-full border px-4 text-sm font-medium transition-[color,border-color,transform] duration-200 active:scale-[0.97]",
                FOCUS,
                on ? "border-transparent text-white" : "border-ink/20 bg-white/70 text-ink hover:border-ink/50",
              )}
            >
              {on && <motion.span layoutId="faq-pill" className="absolute -inset-px rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }} />}
              <span className="relative">{g.title}</span>
            </button>
          );
        })}
      </div>
      {groups.map((g) => (
        <div key={g.id} id={`faq-${g.id}`} role="tabpanel" aria-labelledby={`faq-tab-${g.id}`} hidden={g.id !== topic} className="mt-8">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {g.items.map((f, i) => (
              <Item key={f.q} f={f} startOpen={i === 0} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Faqs;
