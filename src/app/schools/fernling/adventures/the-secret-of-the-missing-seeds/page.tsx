import { AdventurePlayer } from "@/components/adventure/player";
import { adventurePath } from "@/content/adventures";
import { missingSeeds } from "@/content/adventures/missing-seeds";
import { missingSeedsMetadata } from "./adventure-metadata";

export const metadata = missingSeedsMetadata(missingSeeds.title, missingSeeds.description);

export default function MissingSeedsPage() {
  return <AdventurePlayer adventure={missingSeeds} path={adventurePath(missingSeeds)} />;
}
