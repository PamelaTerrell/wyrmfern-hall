import { publicPageMetadata } from "@/app/seo";
import { AdventurePlayer } from "@/components/adventure/player";
import { adventurePath } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";

export const metadata = publicPageMetadata(
  adventurePath(sleepingGarden),
  `${sleepingGarden.title} | Wyrmfern Hall`,
  sleepingGarden.description,
  sleepingGarden.cover,
);

export default function SleepingGardenPage() {
  return <AdventurePlayer adventure={sleepingGarden} path={adventurePath(sleepingGarden)} />;
}
