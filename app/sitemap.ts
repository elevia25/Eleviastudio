import type { MetadataRoute } from "next";
import { siteUrl, projects, articles } from "../components/studio/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", "/services", "/work", "/insights", "/contact"].map(
      (p) => ({ url: siteUrl + p }),
    ),
    ...projects.map((p) => ({ url: siteUrl + p.slug })),
    ...articles.map((a) => ({
      url: siteUrl + "/insights/" + a.slug,
      lastModified: a.updated,
    })),
  ];
}
