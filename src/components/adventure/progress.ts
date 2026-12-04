import type { Adventure } from "@/content/adventures";
import { adventureSteps } from "@/content/adventures/steps";

export type Progress = { stage: number; solved: string[] };

const version = 1;
export const startProgress: Progress = { stage: -1, solved: [] };

function storageKey(adventure: Adventure) {
  return `wyrmfern:adventure:${adventure.id}`;
}

export function restoreProgress(adventure: Adventure): Progress {
  try {
    const saved = window.sessionStorage.getItem(storageKey(adventure));
    if (saved === null) return startProgress;

    const record: unknown = JSON.parse(saved);
    if (!record || typeof record !== "object" || Object.keys(record).length !== 3 ||
        !("version" in record) || record.version !== version ||
        !("position" in record) || typeof record.position !== "string" ||
        !("solved" in record) || !Array.isArray(record.solved)) return startProgress;

    const steps = adventureSteps(adventure);
    const positions = ["letter", ...steps.map(({ id }) => id), "complete"];
    const stage = positions.indexOf(record.position) - 1;
    if (stage < -1) return startProgress;

    const knownIds = new Set(steps.flatMap(({ investigations }) => investigations.map(({ id }) => id)));
    const solved: string[] = [];
    for (const id of record.solved) {
      if (typeof id !== "string" || !knownIds.has(id) || solved.includes(id)) return startProgress;
      solved.push(id);
    }

    const firstUnfinished = steps.findIndex(({ investigations }) =>
      investigations.some(({ id }) => !solved.includes(id)));
    if (firstUnfinished !== -1 && (stage > firstUnfinished ||
        steps.slice(firstUnfinished + 1).some(({ investigations }) =>
          investigations.some(({ id }) => solved.includes(id))))) return startProgress;

    return { stage, solved };
  } catch {
    return startProgress;
  }
}

export function saveProgress(adventure: Adventure, { stage, solved }: Progress) {
  try {
    const storage = window.sessionStorage;
    const key = storageKey(adventure);
    if (stage === -1 && solved.length === 0) {
      storage.removeItem(key);
      return;
    }
    const steps = adventureSteps(adventure);
    const position = stage === -1 ? "letter" : stage === steps.length ? "complete" : steps[stage].id;
    storage.setItem(key, JSON.stringify({ version, position, solved }));
  } catch {
    // Progress remains available in React when session storage is blocked or full.
  }
}
