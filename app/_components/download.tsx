"use client";

import { useSyncExternalStore } from "react";
import { DOWNLOADS, REPO_URL } from "../site";

/** The installer for the system of the visitor, and under it the ones for the others. */
export function Download() {
  const system = useSyncExternalStore(subscribe, readSystem, () => "Windows");
  const own = DOWNLOADS.find((download) => download.system === system) ?? DOWNLOADS[0];
  const others = DOWNLOADS.filter((download) => download !== own);

  return (
    <>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <a
          href={own.url}
          className="rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-white"
        >
          Download for {own.name}
        </a>
        <a
          href={REPO_URL}
          className="rounded-full border border-stem bg-background/60 px-5 py-3 font-medium transition-colors hover:border-subtle"
        >
          View on GitHub
        </a>
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.9375rem]">
        {others.map((download) => (
          <li key={download.system}>
            <a
              href={download.url}
              className="text-soft underline decoration-faint underline-offset-4 transition-colors hover:text-foreground"
            >
              {download.name}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The system does not change while the page is open. */
function subscribe() {
  return () => {};
}

function readSystem() {
  const agent = navigator.userAgent;
  if (agent.includes("Macintosh")) return "macOS";
  // Android says that it is Linux too.
  if (agent.includes("Linux") && !agent.includes("Android")) return "Linux";
  return "Windows";
}
