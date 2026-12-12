import { useSearchParams, Link } from "react-router-dom";
import { ArrowRightIcon, CompassToolIcon, HammerIcon, LifebuoyIcon, type Icon } from "@phosphor-icons/react";
import Seo from "@/components/Seo";
import InquiryForm from "@/components/InquiryForm";
import { CountUp } from "@/components/fx/CountUp";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Cta from "@/components/kit/Cta";
import Faqs from "@/components/kit/Faqs";
import SectionHead from "@/components/kit/SectionHead";
import { answers } from "@/data/answers";
import { WIKA } from "@/data/profile";
import { BOOKING_URL, HIRING_FAQS, OFFERS, STEPS, type Offer } from "@/data/services";
import { PAGES } from "@/lib/page-meta";
import { scrollToId } from "@/lib/lenis";

const ICON: Record<Offer["id"], Icon> = { scope: CompassToolIcon, build: HammerIcon, support: LifebuoyIcon };

const PROOF = [
  { value: WIKA.headline.value, suffix: "", label: "Wika PH downloads, the app I founded" },
  { value: 89050, suffix: "", label: "dictionary entries behind Dialecto, my offline AI tutor" },
  { value: 70, suffix: "", label: "builders trained at one Google Study Jam" },
];

const H2 = "font-hn text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl";

const WorkWithMe = () => {
  const [params] = useSearchParams();
  return (
    <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
      <Seo {...PAGES.workWithMe} />
      <Crumbs here="Work with me" />
      <SectionHead
        as="h1"
        className="mt-8"
        title="Tell me what slows your team down."
        lede="I’m the Founder and CEO of Wika PH and an AI engineer in the Philippines. I build AI products and custom software for businesses."
      />
      <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
        <Cta onClick={() => scrollToId("start", -80)}>Start a project</Cta>
        {BOOKING_URL ? (
          <Cta href={BOOKING_URL} variant="secondary">
            Book a call
          </Cta>
        ) : (
          <Cta to="/work" variant="secondary">
            See my work
          </Cta>
        )}
      </Reveal>

      <Reveal className="mt-16 grid gap-8 border-y border-ink/10 py-8 sm:grid-cols-3">
        {PROOF.map((s) => (
          <div key={s.label}>
            <div className="font-hn text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} ticks={false} />
            </div>
            <div className="mt-2 max-w-[26ch] text-sm leading-snug text-ink/65">{s.label}</div>
          </div>
        ))}
      </Reveal>

      <section aria-labelledby="offers" className="mt-24">
        <h2 id="offers" className={H2}>
          Three ways to start
        </h2>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {OFFERS.map((o, i) => {
            const OfferIcon = ICON[o.id];
            return (
              <Reveal as="li" key={o.id} delay={i * 0.06} className="flex">
                <div className="liquid-glass flex w-full flex-col rounded-[1.5rem] p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                      <OfferIcon size={24} aria-hidden />
                    </span>
                    <h3 className="font-hn text-2xl font-medium tracking-[-0.03em] text-ink">{o.name}</h3>
                  </div>
                  <p className="mt-5 leading-relaxed text-ink/70">{o.blurb}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-ink/10 pt-5 text-[15px] text-ink">
                    {o.gets.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-6">
          <Link to="/ai-workshops-philippines" data-sfx="navigate" className="no-scale group inline-flex min-h-11 items-center gap-2 font-medium text-ink">
            I also run AI talks and workshops
            <ArrowRightIcon size={17} aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="steps" className="mt-24">
        <h2 id="steps" className={H2}>
          How it goes
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t border-ink pt-5">
              <h3 className="font-hn text-lg font-medium tracking-[-0.02em] text-ink">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="start" aria-labelledby="start-title" className="mt-24 grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="start-title" className={H2}>
            Start a project
          </h2>
          <p className="mt-4 max-w-[40ch] leading-relaxed text-ink/65">A few lines are enough. If I’m not the right person, I’ll tell you.</p>
        </div>
        <InquiryForm need={params.get("need")} />
      </section>

      <section aria-labelledby="questions" className="mt-24">
        <h2 id="questions" className={H2}>
          Before you ask
        </h2>
        <div className="mt-10">
          <Faqs items={HIRING_FAQS.slice(0, 5)} />
        </div>
      </section>

      <section aria-labelledby="guides" className="mt-24">
        <h2 id="guides" className={H2}>
          Longer answers
        </h2>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {answers.map((a) => (
            <li key={a.path}>
              <Link to={a.path} data-sfx="navigate" className="no-scale group flex min-h-14 items-center justify-between gap-6 py-4 text-lg text-ink">
                {a.question}
                <ArrowRightIcon size={18} aria-hidden className="shrink-0 text-ink/50 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default WorkWithMe;
