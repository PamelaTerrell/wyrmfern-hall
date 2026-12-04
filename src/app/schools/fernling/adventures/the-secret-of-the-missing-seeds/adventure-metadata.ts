import { publicPageMetadata } from "@/app/seo";
import { adventurePath } from "@/content/adventures";
import { missingSeeds } from "@/content/adventures/missing-seeds";

export function missingSeedsMetadata(title: string, description: string, resource?: string) {
  const path = adventurePath(missingSeeds) + (resource ? "/" + resource : "");
  return publicPageMetadata(path, title + " | Wyrmfern Hall", description, missingSeeds.cover);
}
