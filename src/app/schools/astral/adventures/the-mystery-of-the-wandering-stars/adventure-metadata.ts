import { publicPageMetadata } from "@/app/seo";
import { adventurePath } from "@/content/adventures";
import { wanderingStars } from "@/content/adventures/wandering-stars";

export const starsPath = adventurePath(wanderingStars);

export function wanderingStarsMetadata(title: string, description: string, resource = "") {
  return publicPageMetadata(starsPath + resource, title + " | Wyrmfern Hall", description, wanderingStars.cover);
}
