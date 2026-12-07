import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages = [
  "",
  "/demo",
  "/about",
  "/security",
  "/privacy",
  "/terms",
  "/refunds",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: site.url + path,
    changeFrequency: path ? "monthly" : "weekly",
    priority: path ? 0.6 : 1,
  }));
}
