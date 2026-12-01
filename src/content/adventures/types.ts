import type { Artwork } from "@/content/schools";

export type Vocabulary = readonly [term: string, meaning: string];
export type ScienceDiagram = "photosynthesis" | "moisture" | "plant-structure";

export type Investigation = {
  id: string;
  title: string;
  question: string;
  choices: readonly [string, string, string];
  correct: 0 | 1 | 2;
  feedback: readonly [string, string, string];
  hints: readonly [string, string];
  explanation: string;
};

export type Chapter = {
  id: string;
  title: string;
  artwork?: Artwork;
  narrative: readonly string[];
  discovery?: readonly string[];
  diagram?: ScienceDiagram;
  vocabulary?: readonly Vocabulary[];
  evidence?: string;
  investigations: readonly Investigation[];
};

export type Adventure = {
  id: string;
  slug: string;
  school: string;
  title: string;
  description: string;
  ages: readonly [number, number];
  minutes: readonly [number, number];
  subject: string;
  supportingSubjects: readonly string[];
  access: "Free";
  objectives: readonly string[];
  cover: Artwork;
  introduction: {
    title: string;
    artwork: Artwork;
    narrative: readonly string[];
    salutation: string;
    letter: readonly string[];
    signature: string;
    motto: string;
  };
  chapters: readonly Chapter[];
  completion: {
    title: string;
    artwork: Artwork;
    narrative: readonly string[];
  };
  achievement: { title: string; artwork: Artwork; school: string; text: readonly string[] };
  resources: readonly { slug: string; label: string }[];
};
