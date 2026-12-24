import { readFileSync } from "node:fs";
import { join } from "node:path";
import { anchorOf } from "./headings";

/** The sidebar: the folder of each page, in the order they are read. Titles come from the pages. */
const GROUPS: { title: string; folders: string[] }[] = [
  { title: "Get started", folders: ["", "install", "quick-start"] },
  {
    title: "Work with agents",
    folders: ["sessions", "modes", "subagents", "review-and-git", "rewind-and-fork"],
  },
  { title: "Stay in control", folders: ["permissions", "your-data"] },
  { title: "Models", folders: ["models", "local-models", "usage"] },
  { title: "Plugins", folders: ["mcp-servers", "skills", "hooks"] },
  { title: "Reference", folders: ["tools", "system-prompts", "settings", "shortcuts", "troubleshooting"] },
];

export interface Heading {
  id: string;
  text: string;
  depth: 2 | 3;
}
export interface DocsPage {
  href: string;
  title: string;
  headings: Heading[];
}
export interface DocsGroup {
  title: string;
  pages: DocsPage[];
}
/** A part of a page that the search can find. */
export interface SearchEntry {
  href: string;
  page: string;
  heading: string | null;
  text: string;
}

const hrefOf = (folder: string) => (folder ? `/docs/${folder}` : "/docs");
const read = (folder: string) =>
  readFileSync(join(process.cwd(), "app", "docs", folder, "page.mdx"), "utf8").replaceAll("\r\n", "\n");

function field(source: string, name: "title" | "description") {
  const value = new RegExp(`^  ${name}:\\s*"(.*)",$`, "m").exec(source)?.[1];
  if (!value) throw new Error(`A page of the docs has no ${name}:\n${source.slice(0, 200)}`);
  return value;
}

/** Inline Markdown and components out. */
const inline = (markdown: string) =>
  markdown
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The words of a part of a page. */
const plain = (markdown: string) =>
  inline(
    markdown
      .replace(/^(import|export) .*$/gm, "")
      .replace(/^```.*$/gm, "")
      .replace(/^\|[\s|:-]+\|$/gm, "")
      .replace(/^(-|\d+\.) /gm, ""),
  );

/** The page cut at its headings. What is before the first has none. */
function sectionsOf(source: string) {
  const body = source.slice(source.indexOf("</Lead>") + "</Lead>".length);
  const sections: { heading: Heading | null; text: string }[] = [{ heading: null, text: "" }];
  let code = false;
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) code = !code;
    const [, marks, name] = (!code && /^(#{2,3}) (.+)$/.exec(line)) || [];
    if (marks && name) {
      const text = inline(name);
      sections.push({ heading: { id: anchorOf(text), text, depth: marks.length as 2 | 3 }, text: "" });
    } else {
      sections.at(-1)!.text += `${line}\n`;
    }
  }
  return sections;
}

export const listGroups = (): DocsGroup[] =>
  GROUPS.map(({ title, folders }) => ({
    title,
    pages: folders.map((folder) => {
      const source = read(folder);
      const headings = sectionsOf(source).flatMap(({ heading }) => heading ?? []);
      return { href: hrefOf(folder), title: field(source, "title"), headings };
    }),
  }));

export const listSearchEntries = (): SearchEntry[] =>
  GROUPS.flatMap(({ folders }) => folders).flatMap((folder) => {
    const source = read(folder);
    const page = field(source, "title");
    return sectionsOf(source).map(({ heading, text }) => ({
      href: heading ? `${hrefOf(folder)}#${heading.id}` : hrefOf(folder),
      page,
      heading: heading?.text ?? null,
      text: heading ? plain(text) : `${field(source, "description")} ${plain(text)}`.trim(),
    }));
  });
