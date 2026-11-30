import type { MetadataRoute } from "next";
import { schools } from "@/content/schools";
import { siteOrigin } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only public, indexable pages belong here. The secret vault is excluded.
  const paths = ["/", "/great-hall", ...schools.map(({ slug }) => `/schools/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
