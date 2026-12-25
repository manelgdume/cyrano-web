"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { DocsPage, Heading } from "../_lib/pages";

const NONE: Heading[] = [];

/** The headings of the page, with the one being read marked. */
export function Contents({ pages }: { pages: DocsPage[] }) {
  const path = usePathname();
  const headings = pages.find((page) => page.href === path)?.headings ?? NONE;
  const [reading, choose] = useReading(headings);
  const nav = useRef<HTMLElement>(null);

  // When the list is taller than the window, it follows the page.
  useEffect(() => {
    const list = nav.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !link) return;
    const top = link.offsetTop - list.scrollTop;
    if (top < 48 || top + link.offsetHeight > list.clientHeight - 48)
      list.scrollTop = link.offsetTop - list.clientHeight / 2;
  }, [reading]);

  if (headings.length < 2) return <div className="max-xl:hidden" />;
  return (
    <nav
      ref={nav}
      aria-label="On this page"
      className="scroller-quiet sticky top-16 max-h-[calc(100dvh-4rem)] self-start overflow-y-auto pt-12 pb-12 text-sm max-xl:hidden"
    >
      <p className="font-medium">On this page</p>
      <ul className="mt-2.5 border-l border-strong">
        {headings.map(({ id, text, depth }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === reading ? "location" : undefined}
              onClick={() => choose(id)}
              className={`-ml-px block border-l border-transparent py-1 text-subtle transition-colors hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground ${depth === 3 ? "pl-7" : "pl-4"}`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** How far from the top of the window a heading starts to be read: a bit under where its link leaves it. */
const LINE = 140;

/** The heading being read, and a way to choose another, which stays until the reader moves the page. */
function useReading(headings: Heading[]) {
  const [reading, setReading] = useState<string>();
  const chosen = useRef(false);

  useEffect(() => {
    chosen.current = false;
    const update = () => {
      if (chosen.current) return;
      // Only those of this page: Next.js keeps the last ones visited in the document, hidden.
      const tops = headings.flatMap(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top === undefined ? [] : { id, top };
      });
      // The last headings may never get to the line. If so, it comes down to them along the last screen of the page.
      const end = document.documentElement.scrollHeight - innerHeight;
      const last = Math.min(innerHeight, end);
      const progress = last > 0 ? Math.max(0, 1 - (end - scrollY) / last) : 0;
      const short = Math.max(0, (tops.at(-1)?.top ?? 0) - (end - scrollY) - LINE);
      const line = LINE + 1 + short * progress;
      setReading((tops.findLast(({ top }) => top <= line) ?? headings[0])?.id);
    };
    const release = () => {
      chosen.current = false;
    };
    const moves = ["wheel", "touchmove", "pointerdown", "keydown"];
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    for (const move of moves) addEventListener(move, release, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      for (const move of moves) removeEventListener(move, release);
    };
  }, [headings]);

  const choose = (id: string) => {
    chosen.current = true;
    setReading(id);
  };
  return [reading, choose] as const;
}
