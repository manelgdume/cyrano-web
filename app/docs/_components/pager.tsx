"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocsPage } from "../_lib/pages";

/** The pages before and after this one. */
export function Pager({ pages }: { pages: DocsPage[] }) {
  const path = usePathname();
  const index = pages.findIndex((page) => page.href === path);
  const [previous, next] = [pages[index - 1], pages[index + 1]];
  return (
    <nav aria-label="Previous and next page" className="mt-16 grid gap-4 border-t border-strong pt-8 sm:grid-cols-2">
      {previous ? <Step label="Previous" page={previous} /> : <span className="max-sm:hidden" />}
      {next && <Step label="Next" page={next} className="sm:text-right" />}
    </nav>
  );
}

function Step({ label, page, className = "" }: { label: string; page: DocsPage; className?: string }) {
  return (
    <Link
      href={page.href}
      className={`rounded-xl border border-strong px-5 py-4 transition-colors hover:border-stem hover:bg-card ${className}`}
    >
      <span className="block text-sm text-subtle">{label}</span>
      <span className="mt-0.5 block font-medium">{page.title}</span>
    </Link>
  );
}
