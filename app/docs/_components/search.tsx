"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import type { SearchEntry } from "../_lib/pages";

const MOST = 8;

/** Looks for words in every page, headings first. The text comes when it is opened. */
export function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | "failed">();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const keys = useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"),
    () => "Ctrl K",
  );
  const found = Array.isArray(entries) ? find(entries, query) : [];

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (Array.isArray(entries)) return;
    fetch("/docs/search.json")
      .then((response) => response.json())
      .then(setEntries, () => setEntries("failed"));
  }
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      open();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  function go(entry: SearchEntry | undefined) {
    if (!entry) return;
    dialog.current?.close();
    router.push(entry.href);
  }
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && found.length) {
      event.preventDefault();
      setSelected((selected + step + found.length) % found.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      go(found[selected]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="flex items-center gap-2.5 rounded-lg border border-strong bg-card px-3 py-2 text-sm text-subtle transition-colors hover:border-stem hover:text-foreground lg:w-full"
      >
        <Glass />
        Search
        <kbd className="ml-auto font-sans text-xs text-faint max-lg:hidden">{keys}</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search the docs"
        onClose={() => {
          setQuery("");
          setSelected(0);
        }}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="mx-auto mt-[12dvh] w-[min(38rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-stem bg-card text-foreground shadow-window backdrop:bg-black/70"
      >
        <div className="flex items-center gap-3 px-5">
          <Glass />
          <input
            // Not "search": there the first Escape empties the text instead of closing.
            type="text"
            enterKeyHint="go"
            role="combobox"
            aria-expanded={found.length > 0}
            aria-controls="docs-found"
            aria-activedescendant={found.length ? `found-${selected}` : undefined}
            aria-label="Search the docs"
            placeholder="Search the docs"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onKeyDown}
            className="h-14 min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint"
          />
        </div>
        <ul id="docs-found" role="listbox" aria-label="Results" className="scroller max-h-[56dvh] overflow-y-auto">
          {found.map((entry, index) => (
            <li
              key={entry.href}
              id={`found-${index}`}
              role="option"
              aria-selected={index === selected}
              ref={(row) => {
                if (index === selected) row?.scrollIntoView({ block: "nearest" });
              }}
              onClick={() => go(entry)}
              onMouseMove={() => setSelected(index)}
              className="cursor-pointer border-t border-strong px-5 py-3 aria-selected:bg-hover"
            >
              <p className="font-medium">
                {entry.heading ?? entry.page}
                {entry.heading && <span className="ml-2 text-sm font-normal text-faint">{entry.page}</span>}
              </p>
              <p className="mt-0.5 truncate text-sm text-subtle">{excerpt(entry.text, query)}</p>
            </li>
          ))}
        </ul>
        {query.trim() && !found.length && (
          <p role="status" className="border-t border-strong px-5 py-4 text-sm text-subtle">
            {entries === "failed" && "The search could not be loaded. Close it and try again."}
            {!entries && "Loading…"}
            {Array.isArray(entries) && `Nothing matches “${query.trim()}”.`}
          </p>
        )}
      </dialog>
    </>
  );
}

function Glass() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="size-4 shrink-0 fill-none stroke-subtle stroke-[1.5]">
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3.5 3.5" />
    </svg>
  );
}

/** The parts that have every word, the ones that have them in their heading first. */
function find(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const score = ({ page, heading, text }: SearchEntry) => {
    const name = (heading ?? page).toLowerCase();
    const all = `${name} ${page} ${text}`.toLowerCase();
    if (!words.every((word) => all.includes(word))) return 0;
    const inName = words.filter((word) => name.includes(word)).length;
    return 1 + inName * 3 + (name.startsWith(words[0]!) ? 2 : 0) + (heading ? 0 : inName);
  };
  return entries
    .map((entry) => ({ entry, points: score(entry) }))
    .filter(({ points }) => points > 0)
    .sort((one, other) => other.points - one.points)
    .slice(0, MOST)
    .map(({ entry }) => entry);
}

/** The text from a little before the first word that was looked for. */
function excerpt(text: string, query: string) {
  const word = query.toLowerCase().split(/\s+/).find(Boolean) ?? "";
  const at = text.toLowerCase().indexOf(word);
  const start = at > 50 ? text.indexOf(" ", at - 40) + 1 : 0;
  return `${start ? "…" : ""}${text.slice(start, start + 140)}`;
}
