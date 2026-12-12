import { Link, useLocation } from "react-router-dom";
import { ArrowRightIcon, HandshakeIcon } from "@phosphor-icons/react";
import Seo from "@/components/Seo";
import { Reveal, SplitWords } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Cta from "@/components/kit/Cta";
import { answerByPath, answers } from "@/data/answers";
import { answerMeta } from "@/lib/page-meta";
import NotFound from "./NotFound";

/** One question, answered in the first paragraph, then the detail and the proof. */
const Answer = () => {
  const { pathname } = useLocation();
  const a = answerByPath(pathname.replace(/\/$/, ""));
  if (!a) return <NotFound />;
  return (
    <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
      <Seo {...answerMeta(a)} />
      <Crumbs here="Questions" />
      <SplitWords
        as="h1"
        immediate
        text={a.question}
        className="mt-8 max-w-[20ch] font-hn text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl"
      />
      <Reveal delay={0.1} className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink sm:text-xl">
        {a.short}
      </Reveal>
      <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-3">
        <Cta to={a.cta.to}>
          {a.cta.label === "Work with Me" && <HandshakeIcon size={18} aria-hidden />} {a.cta.label}
        </Cta>
        <Cta to={a.proof.to} variant="secondary">
          {a.proof.label}
        </Cta>
      </Reveal>

      <div className="mt-20 divide-y divide-ink/10 border-y border-ink/10">
        {a.sections.map((s) => (
          <Reveal as="section" key={s.h} y={20} className="grid gap-4 py-9 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-12">
            <h2 className="max-w-[24ch] font-hn text-2xl font-medium leading-tight tracking-[-0.03em] text-ink">{s.h}</h2>
            <div className="max-w-[60ch] text-ink/75">
              {s.p && <p className="leading-relaxed">{s.p}</p>}
              {s.list && (
                <ul className="flex flex-col gap-3">
                  {s.list.map((l) => (
                    <li key={l} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-ink/40">
                      {l}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <nav aria-labelledby="more" className="mt-20">
        <h2 id="more" className="font-hn text-2xl font-medium tracking-[-0.03em] text-ink">
          Other questions
        </h2>
        <ul className="mt-4">
          {answers
            .filter((o) => o !== a)
            .map((o) => (
              <li key={o.path}>
                <Link to={o.path} data-sfx="navigate" className="no-scale group inline-flex min-h-11 items-center gap-2 text-ink/75 transition-colors hover:text-ink">
                  {o.question}
                  <ArrowRightIcon size={16} aria-hidden className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  );
};

export default Answer;
