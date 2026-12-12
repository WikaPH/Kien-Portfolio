import Seo from "@/components/Seo";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Cta from "@/components/kit/Cta";
import Faqs from "@/components/kit/Faqs";
import SectionHead from "@/components/kit/SectionHead";
import { ABOUT_FAQS, HIRING_FAQS } from "@/data/services";
import { PAGES } from "@/lib/page-meta";

const H2 = "mb-8 font-hn text-3xl font-medium tracking-[-0.03em] text-ink";

const Faq = () => (
  <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
    <Seo {...PAGES.faq} />
    <Crumbs here="Questions and answers" />
    <SectionHead as="h1" className="mt-8" title="Questions and answers." />
    <section aria-labelledby="faq-hiring" className="mt-16">
      <h2 id="faq-hiring" className={H2}>
        Working together
      </h2>
      <Faqs items={HIRING_FAQS} />
    </section>
    <section aria-labelledby="faq-about" className="mt-20">
      <h2 id="faq-about" className={H2}>
        About Kien
      </h2>
      <Faqs items={ABOUT_FAQS} />
    </section>
    <Reveal className="mt-14">
      <Cta to="/work-with-me">Work with me</Cta>
    </Reveal>
  </main>
);

export default Faq;
