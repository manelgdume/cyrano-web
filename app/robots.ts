import type { MetadataRoute } from "next";
import { DOWNLOAD_URL, SITE_URL } from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: DOWNLOAD_URL },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
