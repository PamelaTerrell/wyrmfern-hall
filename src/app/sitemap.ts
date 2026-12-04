import type { MetadataRoute } from "next";
import { adventurePath } from "@/content/adventures";
import { ancientClock } from "@/content/adventures/ancient-clock";
import { missingSeeds } from "@/content/adventures/missing-seeds";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";
import { estateMapPath } from "@/content/estate";
import { guardiansPath, traditionsPath } from "@/content/guardians";
import { schools } from "@/content/schools";
import { siteOrigin } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only public, indexable pages belong here. The secret vault is excluded.
  const garden = adventurePath(sleepingGarden);
  const seeds = adventurePath(missingSeeds);
  const clock = adventurePath(ancientClock);
  const paths = [
    "/",
    "/great-hall",
    ...schools.map(({ slug }) => `/schools/${slug}`),
    garden,
    ...sleepingGarden.resources.map(({ slug }) => `${garden}/${slug}`),
    estateMapPath,
    guardiansPath,
    traditionsPath,
    seeds,
    ...missingSeeds.resources.map(({ slug }) => `${seeds}/${slug}`),
    clock,
    ...ancientClock.resources.map(({ slug }) => `${clock}/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
