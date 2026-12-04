import { sleepingGarden } from "./sleeping-garden";
import { missingSeeds } from "./missing-seeds";
import { ancientClock } from "./ancient-clock";
import { wanderingStars } from "./wandering-stars";
import type { Adventure } from "./types";

export type { Adventure, Chapter, Investigation, ScienceDiagram } from "./types";

const adventures = [sleepingGarden, missingSeeds, ancientClock, wanderingStars];

export function findAdventure(id: string) {
  return adventures.find((adventure) => adventure.id === id);
}

export function findGuardianAdventure(guardianId: NonNullable<Adventure["guardianId"]>) {
  return adventures.find((adventure) => adventure.guardianId === guardianId);
}

export function adventurePath(adventure: { school: string; slug: string }) {
  return `/schools/${adventure.school}/adventures/${adventure.slug}`;
}
