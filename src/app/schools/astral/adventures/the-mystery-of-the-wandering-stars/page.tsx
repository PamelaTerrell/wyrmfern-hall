import { AdventurePlayer } from "@/components/adventure/player";
import { wanderingStars } from "@/content/adventures/wandering-stars";
import { starsPath, wanderingStarsMetadata } from "./adventure-metadata";

export const metadata = wanderingStarsMetadata(wanderingStars.title, wanderingStars.description);

export default function WanderingStarsPage() {
  return <AdventurePlayer adventure={wanderingStars} path={starsPath} />;
}
