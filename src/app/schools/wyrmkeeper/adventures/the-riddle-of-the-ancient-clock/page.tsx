import { AdventurePlayer } from "@/components/adventure/player";
import { ancientClock } from "@/content/adventures/ancient-clock";
import { ancientClockMetadata, clockPath } from "./adventure-metadata";

export const metadata = ancientClockMetadata(ancientClock.title, ancientClock.description);

export default function AncientClockPage() {
  return <AdventurePlayer adventure={ancientClock} path={clockPath} />;
}
