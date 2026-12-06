import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Single-page site: one URL. Sections are reached with #anchors.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date() }];
}
