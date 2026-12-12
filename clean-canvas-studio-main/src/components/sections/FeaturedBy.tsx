import { PRESS_LOGOS, type PressLogo } from "@/data/press-logos";
import { scrollToId } from "@/lib/lenis";

/** Every logo covers about the same area, so a long wordmark and a square badge read at one size. */
const size = ({ aspect, weight = 1 }: PressLogo) => {
  const height = Math.min(Math.sqrt(1900 / aspect), 36) * weight;
  return { width: Math.round(height * aspect), height: Math.round(height) };
};

/** The hero's press strip: a glass pill with the outlets sliding through it. Opens the coverage below. */
const FeaturedBy = () => (
  <a
    href="/#press"
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      scrollToId("press");
    }}
    data-sfx="navigate"
    aria-label={`Featured by ${PRESS_LOGOS.map((l) => l.name).join(", ")}. See the coverage.`}
    /* denser glass than the dock: the logos have to read over a dark jacket */
    style={{ background: "rgba(255, 255, 255, 0.72)" }}
    className="no-scale liquid-glass marquee-pause flex h-14 items-center overflow-hidden rounded-full pl-5 outline-none transition-transform duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ink/60 active:scale-[0.98] sm:h-16 sm:pl-7"
  >
    <span className="shrink-0 text-xs font-medium text-ink sm:text-sm">Featured by</span>
    <span aria-hidden className="ml-4 h-5 w-px shrink-0 bg-ink/15 sm:ml-6" />
    <span
      aria-hidden
      className="min-w-0 flex-1 overflow-hidden rounded-r-full [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_90%,transparent)]"
    >
      {/* two identical halves; each is wider than the strip, so the loop has no gap */}
      <span className="marquee-slow flex w-max items-center motion-reduce:![animation:none]">
        {[...PRESS_LOGOS, ...PRESS_LOGOS].map((l, i) => (
          <img
            key={i}
            src={l.src}
            alt=""
            {...size(l)}
            decoding="async"
            className="mr-10 shrink-0 object-contain opacity-70 sm:mr-14"
            style={{ ...size(l), filter: `grayscale(1) brightness(${l.tone ?? 1}) contrast(1.1)` }}
          />
        ))}
      </span>
    </span>
  </a>
);

export default FeaturedBy;
