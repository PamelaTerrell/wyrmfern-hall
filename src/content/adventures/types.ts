import type { Artwork } from "@/content/schools";
import type { GuardianId } from "@/content/guardians";

export type Vocabulary = readonly [term: string, meaning: string];
export type ScienceDiagram = "photosynthesis" | "moisture" | "plant-structure";
export type LearningFigure = "circle" | "triangle" | "square" | "acorn" | "leaf" | "flower" |
  "food" | "song" | "stones" | "water" | "glitter" | "bean" | "root" | "seedling";
export type Activity =
  | { kind: "count"; count: number }
  | { kind: "compare"; trays: readonly [number, number] }
  | { kind: "pattern"; figures: readonly LearningFigure[] }
  | { kind: "sequence"; figures: readonly LearningFigure[] };

export type Investigation = {
  id: string;
  title: string;
  question: string;
  choices: readonly [string, string, string];
  correct: 0 | 1 | 2;
  feedback: readonly [string, string, string];
  hints: readonly [string, string];
  explanation: string;
  activity?: Activity;
  diagram?: "stopped-clock";
  figures?: readonly [LearningFigure, LearningFigure, LearningFigure];
  expanded?: string;
};

export type Chapter = {
  id: string;
  title: string;
  artwork?: Artwork;
  narrative: readonly string[];
  discovery?: readonly string[];
  diagram?: ScienceDiagram;
  laboratory?: "gears" | "pendulums" | "evidence" | "planetary-orbits" | "retrograde" | "astral-observations" | "historical-models";
  vocabulary?: readonly Vocabulary[];
  evidence?: string;
  investigations: readonly Investigation[];
};

export type Adventure = {
  id: string;
  slug: string;
  school: string;
  guardianId?: GuardianId;
  title: string;
  description: string;
  ages: readonly [number, number];
  minutes: readonly [number, number];
  subject: string;
  supportingSubjects: readonly string[];
  access: "Free";
  objectives: readonly string[];
  presentation?: {
    theme?: "wyrmkeeper" | "astral";
    schoolLabel: string;
    number: string;
    location: string;
    letterFrom: string;
    beginLabel: string;
    finishLabel?: string;
    completionInLastChapter?: boolean;
  };
  cover: Artwork;
  introduction: {
    title: string;
    artwork: Artwork;
    narrative: readonly string[];
    salutation: string;
    letter: readonly string[];
    signature: string;
    motto: string;
    closing?: string;
    postscript?: string;
  };
  chapters: readonly Chapter[];
  completion: {
    title: string;
    artwork?: Artwork;
    narrative: readonly string[];
  };
  achievement: {
    title: string;
    artwork: Artwork;
    school: string;
    text: readonly string[];
    transcript?: string;
    nameLine?: { left: number; width: number; bottom: number; scale: number };
  };
  resources: readonly { slug: string; label: string }[];
};
