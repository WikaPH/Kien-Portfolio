import Seo from "@/components/Seo";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Faqs from "@/components/kit/Faqs";
import SectionHead from "@/components/kit/SectionHead";
import { FAQ_GROUPS } from "@/data/services";
import { scrollToId } from "@/lib/lenis";
import { PAGES } from "@/lib/page-meta";

const Faq = () => (
  <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
    <Seo {...PAGES.faq} />
    <Crumbs here="Questions and answers" />
    <SectionHead as="h1" className="mt-8" title="Questions and answers." lede="On AI, software, design and building a company, in plain words." />
    <Reveal delay={0.15} className="mt-8">
      <nav aria-label="Topics">
        <ul className="flex flex-wrap gap-2">
          {FAQ_GROUPS.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  window.history.replaceState(window.history.state, "", `#${g.id}`);
                  scrollToId(g.id, 0);
                }}
                data-sfx="tap"
                className="no-scale flex min-h-11 items-center rounded-full border border-ink/20 bg-white/70 px-4 text-sm font-medium text-ink outline-none transition-[border-color,transform] duration-200 hover:border-ink/50 focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2 active:scale-[0.97]"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Reveal>
    {FAQ_GROUPS.map((g) => (
      <section key={g.id} id={g.id} aria-labelledby={`faq-${g.id}`} className="mt-20 scroll-mt-24">
        <h2 id={`faq-${g.id}`} className="mb-8 font-hn text-3xl font-medium tracking-[-0.03em] text-ink">
          {g.title}
        </h2>
        <Faqs items={g.items} />
      </section>
    ))}
  </main>
);

export default Faq;
