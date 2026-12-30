import type { MetadataRoute } from "next";
import { listGroups } from "./docs/_lib/pages";
import { SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = listGroups().flatMap((group) => group.pages);
  return [{ url: SITE_URL }, ...docs.map(({ href }) => ({ url: `${SITE_URL}${href}` }))];
}
