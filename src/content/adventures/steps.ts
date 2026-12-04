import type { Adventure } from "./types";

export function adventureSteps(adventure: Adventure) {
  return adventure.chapters.flatMap((chapter, index) => adventure.presentation
    ? chapter.investigations.map((investigation) => ({
        chapter, index, id: investigation.id, investigations: [investigation],
      }))
    : [{ chapter, index, id: chapter.id, investigations: chapter.investigations }]);
}
