import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Reveal } from "@/components/fx/Reveal";
import type { Faq } from "@/data/services";

/** Questions with the answers always open: nothing to click, and search engines read all of it. */
const Faqs = ({ items }: { items: Faq[] }) => (
  <dl className="divide-y divide-ink/10 border-y border-ink/10">
    {items.map((f) => (
      <Reveal key={f.q} y={20} className="grid gap-3 py-7 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-9">
        <dt className="max-w-[28ch] font-hn text-xl font-medium leading-snug tracking-[-0.02em] text-ink">{f.q}</dt>
        <dd className="max-w-[60ch] leading-relaxed text-ink/70">
          {f.a}
          {f.help && (
            <p className="mt-4">
              <span className="font-medium text-ink">How I can help:</span> {f.help}
            </p>
          )}
          {f.link && (
            <Link to={f.link.to} data-sfx="navigate" className="no-scale group mt-2 flex min-h-11 w-fit items-center gap-2 font-medium text-ink">
              {f.link.label}
              <ArrowRightIcon size={16} aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
          )}
        </dd>
      </Reveal>
    ))}
  </dl>
);

export default Faqs;
