import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { CodeBlock } from "./app/docs/_components/code-block";
import { Callout, Keys, Lead, Shortcut, Shot } from "./app/docs/_components/prose";
import { anchorOf, textOf } from "./app/docs/_lib/headings";

function Heading({ as: Tag, className, children }: { as: "h2" | "h3"; className: string; children?: ReactNode }) {
  const id = anchorOf(textOf(children));
  return (
    <Tag id={id} className={`group font-medium max-lg:scroll-mt-14 ${className}`}>
      <a href={`#${id}`}>
        {children}
        <span aria-hidden className="ml-2 text-faint opacity-0 transition-opacity group-hover:opacity-100">
          #
        </span>
      </a>
    </Tag>
  );
}

function Anchor({ href = "", children }: ComponentProps<"a">) {
  const className =
    "text-foreground underline decoration-faint decoration-1 underline-offset-4 transition-colors hover:decoration-foreground";
  return href.startsWith("http") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const components = {
  h1: ({ children }) => <h1 className="text-section font-medium">{children}</h1>,
  h2: ({ children }) => (
    <Heading as="h2" className="mt-14 text-[1.625rem] leading-tight tracking-[-0.02em]">
      {children}
    </Heading>
  ),
  h3: ({ children }) => (
    <Heading as="h3" className="mt-9 text-lg">
      {children}
    </Heading>
  ),
  p: ({ children }) => <p className="mt-4 text-soft">{children}</p>,
  a: Anchor,
  strong: ({ children }) => <strong className="font-medium text-foreground">{children}</strong>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-5 text-soft marker:text-faint">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-3 pl-6 text-soft marker:text-subtle">{children}</ol>,
  li: ({ children }) => <li className="pl-1 [&>p]:mt-2 [&>p:first-child]:mt-0">{children}</li>,
  pre: CodeBlock,
  code: ({ children, className }) => (
    <code
      className={
        className ??
        "rounded-md bg-hover px-1.5 py-0.5 font-mono text-[0.85em] break-words text-foreground in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-[1em] in-[pre]:text-inherit"
      }
    >
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div tabIndex={0} role="group" aria-label="Table" className="scroller mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.9375rem]">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-stem py-2.5 pr-5 font-medium last:pr-0">{children}</th>,
  td: ({ children }) => (
    <td className="min-w-32 border-b border-strong py-3 pr-5 align-top text-soft last:pr-0">{children}</td>
  ),
  Callout,
  Keys,
  Lead,
  Shortcut,
  Shot,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
