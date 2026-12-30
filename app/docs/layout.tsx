import { Header } from "../_components/frame";
import { Contents } from "./_components/contents";
import { Pager } from "./_components/pager";
import { Sidebar } from "./_components/sidebar";
import { listGroups } from "./_lib/pages";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  const groups = listGroups();
  const pages = groups.flatMap((group) => group.pages);
  return (
    <>
      <Header />
      <div className="page pt-16 lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[13.5rem_minmax(0,1fr)_12rem]">
        <Sidebar groups={groups} />
        <main className="mx-auto w-full max-w-[46rem] min-w-0 pt-8 pb-24 lg:pt-12">
          <article>{children}</article>
          <Pager pages={pages} />
        </main>
        <Contents pages={pages} />
      </div>
    </>
  );
}
