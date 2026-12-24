import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/** What the page is about, under its title. */
export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-lead text-subtle">{children}</p>;
}

/** Something to know (`note`), or that can do harm (`warning`). */
export function Callout({ kind = "note", children }: { kind?: "note" | "warning"; children: ReactNode }) {
  const color = kind === "warning" ? "border-permission" : "border-stem";
  return (
    <aside className={`mt-6 rounded-r-xl border-l-2 bg-card px-5 py-4 text-soft [&>:first-child]:mt-0 ${color}`}>
      {children}
    </aside>
  );
}

/** Ctrl and a key, or Command and that key on macOS: `<Shortcut>K</Shortcut>`. */
export function Shortcut({ children }: { children: string }) {
  return (
    <>
      <Keys>{`Ctrl ${children}`}</Keys> <span className="text-sm text-subtle">or</span> <Keys>{`⌘ ${children}`}</Keys>
    </>
  );
}

/** Keys to press together: `<Keys>Shift Enter</Keys>`. */
export function Keys({ children }: { children: string }) {
  return (
    <span className="whitespace-nowrap">
      {children.split(" ").map((key) => (
        <kbd
          key={key}
          className="mr-1 inline-block min-w-6 rounded-md border border-stem bg-card px-1.5 py-0.5 text-center font-sans text-[0.8125rem] leading-tight text-soft last:mr-0"
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}

/** A capture of the app, taken at twice the size it is shown. It opens whole in another tab. */
export function Shot({ src, alt, children }: { src: StaticImageData; alt: string; children?: ReactNode }) {
  return (
    <figure className="mt-8">
      <a href={src.src} target="_blank" className="block rounded-xl">
        <Image
          src={src}
          alt={alt}
          quality={90}
          sizes={`(min-width: 832px) min(46rem, ${src.width / 2}px), calc(100vw - 2.5rem)`}
          style={{ maxWidth: `min(100%, ${src.width / 2}px)` }}
          className="mx-auto h-auto w-full rounded-xl outline outline-strong"
        />
      </a>
      {children && <figcaption className="mt-3 text-center text-sm text-subtle">{children}</figcaption>}
    </figure>
  );
}
