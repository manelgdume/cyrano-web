"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { DocsGroup } from "../_lib/pages";
import { Search } from "./search";

/** The pages of the docs. On a small screen, a bar under the header that unfolds them. */
export function Sidebar({ groups }: { groups: DocsGroup[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const current = groups.flatMap((group) => group.pages).find((page) => page.href === path);
  return (
    <aside className="scroller-quiet sticky top-16 z-[5] max-lg:-mx-5 max-lg:border-b max-lg:border-strong max-lg:bg-background max-lg:px-5 sm:max-lg:-mx-8 sm:max-lg:px-8 lg:h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:pt-10 lg:pr-2 lg:pb-4">
      <div className="flex items-center justify-between gap-4 max-lg:h-13">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="docs-pages"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 items-center gap-2.5 py-2 font-medium lg:hidden"
        >
          <svg
            viewBox="0 0 16 16"
            aria-hidden
            className={`size-3 shrink-0 fill-none stroke-subtle stroke-2 transition-transform ${open ? "rotate-90" : ""}`}
          >
            <path d="m5 2 6 6-6 6" />
          </svg>
          <span className="truncate">{current?.title ?? "Docs"}</span>
        </button>
        <Search />
      </div>
      <nav
        id="docs-pages"
        aria-label="Docs"
        className={`scroller-quiet max-lg:max-h-[calc(100dvh-7.25rem)] max-lg:overflow-y-auto max-lg:pt-2 max-lg:pb-8 lg:mt-8 ${open ? "" : "max-lg:hidden"}`}
      >
        {groups.map(({ title, pages }) => (
          <div key={title} className="mt-7 first:mt-0">
            <p className="text-sm font-medium">{title}</p>
            <ul className="mt-2 border-l border-strong">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={page.href === path ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-subtle transition-colors hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
