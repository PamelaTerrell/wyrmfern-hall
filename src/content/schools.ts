export type Artwork = {
  src: `/images/${string}.png`;
  width: number;
  height: number;
  alt: string;
};

export type SchoolId = "fernling" | "lantern" | "wyrmkeeper" | "astral";

type School = {
  id: SchoolId;
  slug: string;
  name: string;
  ages: readonly [minimum: number, maximum: number];
  identity: string;
  motto: string;
  crest: Artwork;
  environment: { name: string; artwork: Artwork };
  accent: { ink: string; surface: string };
  welcome: string;
  subjects: readonly string[];
  adventureRefs: readonly string[];
};

export const academy = {
  crest: {
    src: "/images/wyrmfern-hall-crest.png",
    width: 1254,
    height: 1254,
    alt: "Wyrmfern Hall crest with a golden dragon, open book, and compass rose",
  },
  hall: {
    src: "/images/great-hall.png",
    width: 1672,
    height: 941,
    alt: "A vaulted stone hall with golden dragon statues, a marble compass rose, and four school archways",
  },
} satisfies Record<string, Artwork>;

export const schools: readonly School[] = [
  {
    id: "fernling",
    slug: "fernling",
    name: "Fernling School",
    ages: [4, 6],
    identity: "Wonder and Discovery",
    motto: "Wonder begins here.",
    crest: {
      src: "/images/fernling-school-crest.png",
      width: 1254,
      height: 1254,
      alt: "Fernling School crest with a young golden dragon, butterfly, and acorn",
    },
    environment: {
      name: "The Enchanted Gardens",
      artwork: {
        src: "/images/fernling-enchanted-gardens.png",
        width: 1671,
        height: 941,
        alt: "A young golden dragon beside a stream, with lit reading nooks and a glass conservatory in the twilight gardens",
      },
    },
    accent: { ink: "#c1df9a", surface: "#293c24" },
    welcome: "Cross the little stone bridge into the Enchanted Gardens. A young dragon waits by the stream, and the lanterns are just coming on. What will you notice first?",
    subjects: [
      "Early reading and storytelling",
      "Counting, shapes, and patterns",
      "Colors and careful observation",
      "Plants and woodland animals",
      "Simple reasoning",
    ],
    adventureRefs: ["fernling-missing-seeds"],
  },
  {
    id: "lantern",
    slug: "lantern",
    name: "Lantern School",
    ages: [7, 9],
    identity: "Curiosity and Exploration",
    motto: "Curiosity lights the way.",
    crest: {
      src: "/images/lantern-school-crest.png",
      width: 1254,
      height: 1254,
      alt: "Lantern School crest with a golden lantern above an arched woodland path",
    },
    environment: {
      name: "The Woodland of Discovery",
      artwork: {
        src: "/images/lantern-woodland-of-discovery.png",
        width: 1671,
        height: 941,
        alt: "An elevated research station built into an ancient tree, with a telescope, stone arches, and a lantern-lit woodland path",
      },
    },
    accent: { ink: "#f1c583", surface: "#3f2e17" },
    welcome: "Follow the lanterns to a research station high in an old tree. Look closely, sketch what you see, and use the woodland paths and maps to decide where to explore next.",
    subjects: [
      "Reading and vocabulary",
      "Mathematics, measurement, and patterns",
      "Maps, directions, and geography",
      "Woodland ecosystems and astronomy",
      "Scientific observation and evidence",
      "Logical reasoning and creative problem-solving",
    ],
    adventureRefs: ["lantern-sleeping-garden"],
  },
  {
    id: "wyrmkeeper",
    slug: "wyrmkeeper",
    name: "Wyrmkeeper School",
    ages: [10, 12],
    identity: "Reasoning and Adventure",
    motto: "Knowledge is a treasure.",
    crest: {
      src: "/images/wyrmkeeper-school-crest.png",
      width: 1254,
      height: 1254,
      alt: "Wyrmkeeper School crest with a golden dragon, books, and an ancient key",
    },
    environment: {
      name: "The Grand Library",
      artwork: {
        src: "/images/wyrmkeeper-grand-library.png",
        width: 1670,
        height: 941,
        alt: "A golden dragon beside a research table in a vaulted library with winding stairs and towering shelves",
      },
    },
    accent: { ink: "#edb8c7", surface: "#412632" },
    welcome: "The Grand Library holds maps, manuscripts, and mysteries in its lantern-lit galleries. At the research table, a single clue can lead to a new question or change how you read an old story.",
    subjects: [
      "Mathematics and pattern recognition",
      "History and ancient civilizations",
      "Literature and creative writing",
      "Geography and cartography",
      "Cryptography and logical reasoning",
      "Scientific reasoning and evidence evaluation",
    ],
    adventureRefs: ["wyrmkeeper-ancient-clock"],
  },
  {
    id: "astral",
    slug: "astral",
    name: "Astral School",
    ages: [13, 16],
    identity: "Knowledge and Mastery",
    motto: "Beyond the known awaits discovery.",
    crest: {
      src: "/images/astral-school-crest.png",
      width: 1254,
      height: 1254,
      alt: "Astral School crest with an ancient golden dragon and astronomical instruments",
    },
    environment: {
      name: "The Celestial Observatory",
      artwork: {
        src: "/images/astral-celestial-observatory.png",
        width: 1672,
        height: 941,
        alt: "An ancient golden dragon beside a brass telescope beneath an open dome and an imagined celestial sky",
      },
    },
    accent: { ink: "#b9d7ff", surface: "#203346" },
    welcome: "Beneath the open dome of the Celestial Observatory, charts and instruments invite you to look more closely. Follow a question from your first observation to a model you can test and refine.",
    subjects: [
      "Astronomy, astrophysics, and Earth science",
      "Algebra, geometry, and mathematical modeling",
      "Physics and chemistry",
      "Engineering and technology",
      "Scientific methodology and independent research",
      "Philosophy and the history of discovery",
    ],
    adventureRefs: ["astral-wandering-stars"],
  },
];

export function findSchool(slug: string) {
  return schools.find((school) => school.slug === slug);
}
