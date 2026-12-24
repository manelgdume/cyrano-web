import Link from "next/link";
import type { ReactNode } from "react";
import { DOWNLOAD_URL, REPO_URL } from "../site";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="bar fixed inset-x-0 top-0 z-10">
      <div className="page flex h-16 items-center gap-5 md:gap-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-medium">
          <Logo animated className="size-6" />
          Cyrano
        </Link>
        <nav aria-label="Main" className="ml-auto flex gap-7 text-[0.9375rem]">
          <NavLink href="/#how" className="max-md:hidden">
            How it works
          </NavLink>
          <NavLink href="/#models" className="max-md:hidden">
            Models
          </NavLink>
          <NavLink href="/#faq" className="max-md:hidden">
            FAQ
          </NavLink>
          <NavLink href="/docs">Docs</NavLink>
          <NavLink href={REPO_URL} className="max-md:hidden">
            GitHub
          </NavLink>
        </nav>
        <a
          href={DOWNLOAD_URL}
          className="rounded-full bg-primary px-4 py-2 text-[0.9375rem] font-medium text-primary-foreground transition-colors hover:bg-white"
        >
          Download
        </a>
      </div>
    </header>
  );
}

function NavLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={`text-soft transition-colors hover:text-foreground ${className}`}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="text-foreground underline decoration-faint decoration-2 underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
    </a>
  );
}

const FOOTER = [
  {
    title: "Product",
    links: [
      ["How it works", "/#how"],
      ["Models", "/#models"],
      ["FAQ", "/#faq"],
      ["Download", "/#download"],
    ],
  },
  {
    title: "Project",
    links: [
      ["Docs", "/docs"],
      ["GitHub", REPO_URL],
      ["Issues", `${REPO_URL}/issues`],
      ["Contributing", `${REPO_URL}/blob/main/CONTRIBUTING.md`],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/#privacy"],
      ["Security", `${REPO_URL}/blob/main/SECURITY.md`],
      ["License", `${REPO_URL}/blob/main/LICENSE`],
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="page pt-14 pb-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-medium">
              <Logo className="size-8" />
              Cyrano
            </Link>
            <p className="mt-4 max-w-[21rem] text-subtle">
              Cyrano wrote the letters and another man signed them. Now you prompt, and it’s your name on the commit.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {FOOTER.map(({ title, links }) => (
              <div key={title}>
                <p className="font-medium">{title}</p>
                <ul className="mt-3">
                  {links.map(([name, href]) => (
                    <li key={name}>
                      <Link
                        href={href}
                        className="inline-block py-1.5 text-subtle transition-colors hover:text-foreground"
                      >
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-strong pt-6 text-sm text-subtle lg:mt-20">
          <p>© 2026 Cyrano contributors. MIT License.</p>
          <a href="#" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
