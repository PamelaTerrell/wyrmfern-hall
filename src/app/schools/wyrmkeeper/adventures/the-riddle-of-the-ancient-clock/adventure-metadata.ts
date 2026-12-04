import { publicPageMetadata } from "@/app/seo";
import { adventurePath } from "@/content/adventures";
import { ancientClock } from "@/content/adventures/ancient-clock";

export const clockPath = adventurePath(ancientClock);

export function ancientClockMetadata(title: string, description: string, resource = "") {
  return publicPageMetadata(clockPath + resource, title + " | Wyrmfern Hall", description, ancientClock.cover);
}
