import Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
  // handy for poking at scroll-driven sections from the console in dev
  if (import.meta.env.DEV) (window as unknown as { __lenis?: Lenis | null }).__lenis = l;
};

export const getLenis = () => instance;

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Smooth-scroll to an element id (Lenis if running, native otherwise). */
export function scrollToId(id: string, offset = 0, until = performance.now() + 6000) {
  const el = document.getElementById(id);
  // Pages and lower sections load on demand; on a slow phone that can take seconds.
  if (!el) {
    if (performance.now() < until) requestAnimationFrame(() => scrollToId(id, offset, until));
    return;
  }
  if (instance) {
    // Lenis measures the page a moment after it changes; until then it would stop at the old, shorter end.
    instance.resize();
    instance.scrollTo(el, { offset, duration: 1.4, easing: easeOutExpo });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop(immediate = false) {
  if (instance) instance.scrollTo(0, { immediate, duration: 1.4, easing: easeOutExpo });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}
