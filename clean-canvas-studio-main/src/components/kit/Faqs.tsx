import { Reveal } from "@/components/fx/Reveal";
import type { Faq } from "@/data/services";

/** Questions with the answers always open: nothing to click, and search engines read all of it. */
const Faqs = ({ items }: { items: Faq[] }) => (
  <dl className="divide-y divide-ink/10 border-y border-ink/10">
    {items.map((f) => (
      <Reveal key={f.q} y={20} className="grid gap-3 py-7 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-9">
        <dt className="max-w-[28ch] font-hn text-xl font-medium leading-snug tracking-[-0.02em] text-ink">{f.q}</dt>
        <dd className="max-w-[60ch] leading-relaxed text-ink/70">{f.a}</dd>
      </Reveal>
    ))}
  </dl>
);

export default Faqs;
