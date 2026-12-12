import { useState } from "react";
import { CheckIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import Seo from "@/components/Seo";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Cta from "@/components/kit/Cta";
import SectionHead from "@/components/kit/SectionHead";
import { BIONOTE, EMAIL, SHORT_BIO, WIKA } from "@/data/profile";
import { awards, press, SPEAKING_TOPICS } from "@/data/recognition";
import { PAGES } from "@/lib/page-meta";
import { sfx } from "@/lib/sound";

const PHOTOS = [
  { src: "/press-kit/kien-serapio-portrait.jpg", label: "Portrait", alt: "Kien Serapio in a varsity jacket, black and white" },
  { src: "/press-kit/kien-serapio-barong.jpg", label: "Formal, in barong", alt: "Kien Serapio in a barong, black and white" },
  { src: "/press-kit/kien-serapio-smiling.jpg", label: "Smiling", alt: "Kien Serapio smiling, black and white" },
];

const H2 = "font-hn text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl";

const Bio = ({ label, text }: { label: string; text: string }) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      sfx("success");
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  };
  return (
    <div className="grid gap-4 py-8 md:grid-cols-[1fr_2.4fr] md:gap-12">
      <div>
        <h3 className="text-lg font-medium text-ink">{label}</h3>
        <button
          type="button"
          onClick={copy}
          data-sfx="tap"
          className="no-scale -ml-3 mt-1 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
          aria-label={`Copy the ${label.toLowerCase()}`}
        >
          {state === "copied" ? <CheckIcon size={16} aria-hidden /> : <CopyIcon size={16} aria-hidden />}
          <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : "Copy"}</span>
        </button>
      </div>
      <p className="max-w-[60ch] text-lg leading-relaxed text-ink/75">{text}</p>
    </div>
  );
};

const Shots = () => (
  <ul className="mt-8 grid gap-6 sm:grid-cols-3">
    {PHOTOS.map((p) => (
      <Reveal as="li" key={p.src}>
        <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10" />
        <a
          href={p.src}
          download
          data-sfx="tap"
          className="no-scale mt-1 flex min-h-11 items-center justify-between gap-3 text-sm font-medium text-ink"
          aria-label={`Download photo: ${p.label}`}
        >
          {p.label}
          <DownloadSimpleIcon size={18} aria-hidden className="shrink-0" />
        </a>
      </Reveal>
    ))}
  </ul>
);

const FACTS: [string, string][] = [
  ["Name", "Kien Serapio (full name: Kien Leriss R. Serapio)"],
  ["Title", "Founder and CEO of Wika PH"],
  ["Also", "AI engineer and software developer"],
  ["Based in", "Quezon City, Philippines"],
  ["Wika PH", `${WIKA.headline.value.toLocaleString("en-US")} downloads as of ${WIKA.downloadsAsOf}, and more than 3,900 learners as of ${WIKA.asOf}`],
  ["Recognition", awards.filter((a) => a.featured).map((a) => `${a.title}, ${a.org}`).join(". ")],
];

const PressKit = () => (
  <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
    <Seo {...PAGES.pressKit} />
    <Crumbs here="Press kit" />
    <SectionHead as="h1" className="mt-8" title="Press kit." lede="Bios, photos and facts for journalists and event hosts." />

    <section aria-label="Bios" className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
      <Bio label="Short bio" text={SHORT_BIO} />
      <Bio label="Long bio" text={BIONOTE} />
    </section>

    <section aria-labelledby="kit-photos" className="mt-24">
      <h2 id="kit-photos" className={H2}>
        Photos
      </h2>
      <Shots />
    </section>

    <section aria-labelledby="kit-facts" className="mt-24">
      <h2 id="kit-facts" className={H2}>
        Facts
      </h2>
      <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {FACTS.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-5 md:grid-cols-[1fr_2.4fr] md:gap-12">
            <dt className="font-medium text-ink">{k}</dt>
            <dd className="max-w-[60ch] leading-relaxed text-ink/75">{v}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section aria-labelledby="kit-topics" className="mt-24 grid gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h2 id="kit-topics" className={H2}>
          Talk topics
        </h2>
        <ul className="mt-6 flex flex-col gap-3 text-ink/75">
          {SPEAKING_TOPICS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className={H2}>Coverage</h2>
        <ul className="mt-4">
          {press.slice(0, 6).map((p) => (
            <li key={p.id}>
              <a href={p.url} target="_blank" rel="noreferrer" data-sfx="tap" className="no-scale inline-flex min-h-11 items-center text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink">
                {p.outlet}, {p.date}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <Reveal className="mt-20 flex flex-wrap gap-3">
      <Cta href={`mailto:${EMAIL}?subject=${encodeURIComponent("Press question")}`}>Ask a press question</Cta>
      <Cta to="/work-with-me?need=talk" variant="secondary">
        Invite me to speak
      </Cta>
    </Reveal>
  </main>
);

export default PressKit;
