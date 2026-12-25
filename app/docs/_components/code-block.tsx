"use client";

import { useRef, useState, type ComponentProps } from "react";

/** Code with a button that copies it. */
export function CodeBlock(props: ComponentProps<"pre">) {
  const code = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(code.current?.innerText.trimEnd() ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return (
    <div className="relative mt-6">
      <pre
        ref={code}
        tabIndex={0}
        className="scroller overflow-x-auto rounded-xl border border-strong bg-card py-4 pr-20 pl-5 font-mono text-[0.8125rem] leading-relaxed text-soft"
        {...props}
      />
      <button
        type="button"
        onClick={copy}
        className="absolute top-2.5 right-2.5 rounded-md border border-strong bg-card px-2.5 py-1 text-xs text-subtle transition-colors hover:border-stem hover:text-foreground"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
