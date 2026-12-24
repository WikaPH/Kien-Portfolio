import { Children, isValidElement, useRef, type ReactNode } from "react";
import { YoutubeLogo, X } from "@phosphor-icons/react";
import { Img } from "@/components/kit/Img";

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((c) => (typeof c === "string" || typeof c === "number" ? String(c) : isValidElement<{ children?: ReactNode }>(c) ? textOf(c.props.children) : ""))
    .join("");

export const slugify = (node: ReactNode) =>
  textOf(node)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Click to see the picture full size. Native dialog: Escape and focus return come free. */
const Figure = ({ src, alt, title }: { src?: string; alt?: string; title?: string }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <figure className="not-prose my-10">
      <button
        type="button"
        aria-label={`Enlarge image: ${alt ?? ""}`}
        onClick={() => dialog.current?.showModal()}
        className="no-scale block w-full cursor-zoom-in"
      >
        <Img src={src} alt={alt ?? ""} sizes="(min-width: 1024px) 800px, 92vw" className="w-full rounded-2xl bg-neutral-100" />
      </button>
      {title && <figcaption className="mt-3 text-center text-sm text-ink/65">{title}</figcaption>}
      <dialog
        ref={dialog}
        aria-label={alt ?? "Image"}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[92vh] max-w-[94vw] cursor-zoom-out overflow-visible bg-transparent p-0 overscroll-contain backdrop:bg-white/95"
      >
        <img src={src} alt={alt ?? ""} loading="lazy" className="max-h-[88vh] max-w-[94vw] rounded-2xl object-contain" />
        <button type="button" aria-label="Close image" className="fixed right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-white text-ink">
          <X />
        </button>
      </dialog>
    </figure>
  );
};

const A = ({ href, children }: { href?: string; children?: ReactNode }) => {
  const external = href && /^https?:/.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} data-sfx="tap" className="no-scale">
      {children}
    </a>
  );
};

/** A video link on its own line becomes a card. */
const VideoCard = ({ href, children }: { href: string; children?: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" data-sfx="tap" className="no-scale not-prose my-6 flex items-center gap-4 rounded-xl border border-ink/10 p-4 transition-colors hover:bg-neutral-50">
    <span className="grid h-14 w-20 shrink-0 place-items-center rounded-lg bg-neutral-100 text-ink">
      <YoutubeLogo size={26} weight="fill" />
    </span>
    <span className="min-w-0">
      <span className="block text-base font-medium leading-snug text-ink">{textOf(children).replace(/^Watch on YouTube:\s*/, "")}</span>
      <span className="mt-1 block text-sm text-ink/65">youtube.com</span>
    </span>
  </a>
);

/** Markdown → site components. Image titles become captions. */
export const mdxComponents = {
  img: Figure,
  a: A,
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 id={slugify(children)} className="scroll-mt-28">
      {children}
    </h2>
  ),
  // figures and cards can't live inside <p>; unwrap paragraphs that only hold one
  p: ({ children }: { children?: ReactNode }) => {
    if (isValidElement<{ src?: string; href?: string; children?: ReactNode }>(children)) {
      const { src, href, children: label } = children.props;
      if (src) return <>{children}</>;
      if (href && /youtube\.com|youtu\.be/.test(href)) return <VideoCard href={href}>{label}</VideoCard>;
    }
    return <p>{children}</p>;
  },
  table: ({ children }: { children?: ReactNode }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-ink/10">
      <table className="!my-0 [&_td]:border [&_td]:border-ink/10 [&_td]:!p-3 [&_th]:border [&_th]:border-ink/10 [&_th]:!p-3">{children}</table>
    </div>
  ),
};
