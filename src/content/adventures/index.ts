import { sleepingGarden } from "./sleeping-garden";
import { missingSeeds } from "./missing-seeds";

export type { Adventure, Chapter, Investigation, ScienceDiagram } from "./types";

const adventures = [sleepingGarden, missingSeeds];

export function findAdventure(id: string) {
  return adventures.find((adventure) => adventure.id === id);
}

export function adventurePath(adventure: { school: string; slug: string }) {
  return `/schools/${adventure.school}/adventures/${adventure.slug}`;
}
