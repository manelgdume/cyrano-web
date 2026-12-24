"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { DocsPage } from "../_lib/pages";

/** The headings of the page, with the one being read marked. */
export function Contents({ pages }: { pages: DocsPage[] }) {
  const path = usePathname();
  const headings = pages.find((page) => page.href === path)?.headings ?? [];
  const reading = useReading(path);
  if (headings.length < 2) return <div className="max-xl:hidden" />;
  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 max-h-[calc(100dvh-4rem)] self-start overflow-y-auto pt-12 pb-12 text-sm max-xl:hidden"
    >
      <p className="font-medium">On this page</p>
      <ul className="mt-2.5">
        {headings.map(({ id, text, depth }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === reading ? "location" : undefined}
              className={`block py-1 text-subtle transition-colors hover:text-foreground aria-[current]:text-foreground ${depth === 3 ? "pl-3.5" : ""}`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The last heading that has gone past the top of the window. */
function useReading(path: string) {
  const [reading, setReading] = useState<string>();
  useEffect(() => {
    const update = () => {
      const headings = [...document.querySelectorAll<HTMLElement>("article :is(h2, h3)[id]")];
      const atTheEnd = innerHeight + scrollY >= document.querySelector("article")!.offsetHeight + 200;
      const past = headings.filter((heading) => heading.getBoundingClientRect().top < 140);
      const visible = headings.filter((heading) => heading.getBoundingClientRect().top < innerHeight);
      setReading((atTheEnd && past.length ? visible : past).at(-1)?.id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [path]);
  return reading;
}
