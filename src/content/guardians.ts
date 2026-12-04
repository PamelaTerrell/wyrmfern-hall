import type { Artwork, SchoolId } from "./schools";

export const guardiansPath = "/guardians";
export const traditionsPath = "/traditions";

export const councilArtwork = {
  src: "/images/council-of-guardians.png",
  width: 1671,
  height: 941,
  alt: "Golden Aurevandor, wearing an embroidered emerald cloak, joins four other dragon guardians around a map and five themed table runners in an ornate vaulted hall",
} satisfies Artwork;

export type GuardianId = "aurevandor" | "fernwyn" | "emberwick" | "thornevale" | "celestara";

export type Guardian = {
  id: GuardianId;
  slug: string;
  name: string;
  title: string;
  honoraryTitle: string;
  school?: SchoolId;
  residence: string;
  portrait: Artwork;
  signatureColors: string;
  accent: string;
  appearance: string;
  personality: string;
  history: readonly string[];
  philosophy: string;
  expression: string;
  recurringExpression?: string;
  welcome: string;
  destination: { href: string; label: string };
};

export const aurevandor: Guardian = {
  id: "aurevandor",
  slug: "aurevandor",
  name: "Aurevandor",
  title: "The Grand Keeper of Wyrmfern Hall",
  honoraryTitle: "Guardian of the Everlasting Lantern",
  residence: "The Great Hall",
  portrait: { src: "/images/guardian-aurevandor.png", width: 1086, height: 1448,
    alt: "Aurevandor, an ancient golden dragon in an embroidered emerald cloak and golden medallion, seated beside a stack of manuscripts" },
  signatureColors: "Emerald and antique gold",
  accent: "#e6c17a",
  appearance: "Ancient golden dragon with emerald eyes, magnificent sweeping horns, golden wings, an emerald embroidered cloak and an ornate golden medallion.",
  personality: "Wise, dignified, patient, quietly humorous and endlessly curious.",
  history: [
    "Long before the four schools opened their doors, Aurevandor wandered distant lands collecting stories, manuscripts, discoveries and unanswered questions.",
    "He came to believe that the greatest treasure was not gold, jewels or ancient relics, but the knowledge that could be passed from one generation to another.",
    "And so, among ancient woodlands and beneath the watchful stars, Wyrmfern Hall was founded as a sanctuary for curious minds.",
    "To this day, Aurevandor welcomes every explorer, believing that even the smallest question may lead to an extraordinary discovery.",
  ],
  philosophy: "Knowledge grows when shared. Questions, mistakes and perseverance are natural parts of learning.",
  expression: "Knowledge is the treasure that grows whenever it is shared.",
  welcome: "Welcome, Explorer. Within these halls, every question is treasured, every discovery celebrated, and every curious mind belongs.",
  destination: { href: "/great-hall", label: "Visit the Great Hall" },
};

export const guardians: readonly Guardian[] = [
  aurevandor,
  {
    id: "fernwyn", slug: "fernwyn", name: "Fernwyn", school: "fernling",
    title: "Guardian of Fernling School", honoraryTitle: "Keeper of Little Wonders", residence: "The Enchanted Gardens",
    portrait: { src: "/images/guardian-fernwyn.png", width: 1086, height: 1448,
      alt: "Fernwyn, an emerald dragon with golden horns and a botanical cloak, among flowers and books in a garden study" },
    signatureColors: "Spring green, emerald, cream and gold", accent: "#c1df9a",
    appearance: "Emerald scales, warm amber eyes, golden horns, a botanical cloak, floral adornments and a leaf-inspired medallion.",
    personality: "Nurturing, observant, playful, patient and fascinated by nature.",
    history: [
      "Fernwyn believes that wonder is where all learning begins. She finds extraordinary beauty in tiny seedlings, unusual stones, butterfly wings and the changing seasons.",
      "She encourages young explorers to look closely, ask questions and discover things for themselves. No discovery is too small to celebrate.",
    ],
    philosophy: "Learning begins with observation, play, curiosity and the confidence to explore.",
    expression: "Even the smallest seed holds the promise of something extraordinary.",
    welcome: "Come, little Explorer. There are wonders hiding in the smallest corners of our gardens. What shall we discover together?",
    destination: { href: "/schools/fernling", label: "Visit Fernling School" },
  },
  {
    id: "emberwick", slug: "emberwick", name: "Emberwick", school: "lantern",
    title: "Guardian of Lantern School", honoraryTitle: "Keeper of Curious Paths", residence: "The Woodland of Discovery",
    portrait: { src: "/images/guardian-emberwick.png", width: 1086, height: 1448,
      alt: "Emberwick, a copper dragon with brass goggles and a magnifying glass, leaning over an illustrated journal in his workshop" },
    signatureColors: "Copper, warm amber and bronze", accent: "#efbd79",
    appearance: "Copper scales, blue eyes, swept-back horns, brass explorer’s goggles, a detailed explorer’s cloak, compass medallion and magnifying glass.",
    personality: "Adventurous, inventive, energetic, resourceful, inquisitive and humorous.",
    history: [
      "Emberwick has spent centuries exploring forgotten pathways, studying unusual plants, investigating ancient mechanisms and recording the wonders of the natural world.",
      "His collection of journals contains thousands of discoveries, alongside countless questions he has yet to answer.",
      "He takes great delight in admitting when he does not know something.",
    ],
    philosophy: "Curiosity leads to investigation. Careful observation, experimentation and evidence help us understand the world.",
    expression: "Every great discovery begins with a little curiosity.",
    recurringExpression: "What an excellent question. Shall we investigate?",
    welcome: "Ah, an Explorer! Bring your curiosity and your finest questions. There is always something waiting to be investigated.",
    destination: { href: "/schools/lantern", label: "Visit Lantern School" },
  },
  {
    id: "thornevale", slug: "thornevale", name: "Thornevale", school: "wyrmkeeper",
    title: "Guardian of Wyrmkeeper School", honoraryTitle: "Keeper of Ancient Knowledge", residence: "The Grand Library",
    portrait: { src: "/images/guardian-thornevale.png", width: 1086, height: 1448,
      alt: "Thornevale, a burgundy dragon wearing spectacles and an embroidered robe, reading a manuscript in a library" },
    signatureColors: "Rich burgundy, bronze and antique gold", accent: "#edb3bc",
    appearance: "Burgundy scales, violet eyes, elaborate golden horn ornaments, spectacles, an embroidered scholarly robe and an open-book medallion.",
    personality: "Intellectual, witty, resourceful, composed and fond of challenging riddles.",
    history: [
      "Thornevale has devoted centuries to preserving ancient manuscripts, deciphering forgotten languages, studying remarkable inventions and investigating the mysteries of history.",
      "His library contains mechanical puzzles, mathematical instruments, historical artifacts and mysterious manuscripts.",
      "He encourages explorers to question assumptions, examine evidence and consider different perspectives.",
      "He believes understanding why an answer is correct is more valuable than simply knowing it.",
    ],
    philosophy: "Reasoning, evidence and creative problem-solving deepen understanding. Some questions have more than one valid solution.",
    expression: "The greatest mysteries yield to those who dare to think differently.",
    welcome: "Welcome to the Grand Library. Its shelves hold many answers, but I suspect your questions will prove even more interesting.",
    destination: { href: "/schools/wyrmkeeper", label: "Visit Wyrmkeeper School" },
  },
  {
    id: "celestara", slug: "celestara", name: "Celestara", school: "astral",
    title: "Guardian of Astral School", honoraryTitle: "Keeper of the Infinite Sky", residence: "The Celestial Observatory",
    portrait: { src: "/images/guardian-celestara.png", width: 1086, height: 1448,
      alt: "Celestara, a sapphire and silver dragon in constellation-embroidered robes, among star charts in a moonlit observatory" },
    signatureColors: "Deep sapphire, midnight indigo, silver and antique gold", accent: "#b9d5ff",
    appearance: "Sapphire and silver scales, luminous blue eyes, sweeping horns, celestial wings, golden star ornaments and constellation-embroidered robes.",
    personality: "Graceful, contemplative, analytical, visionary and quietly witty.",
    history: [
      "Celestara has spent centuries observing the heavens, studying the movement of planets and contemplating the extraordinary laws that govern the natural world.",
      "Her observatory contains generations of astronomical journals, intricate instruments, celestial charts and carefully recorded observations.",
      "She teaches explorers that knowledge is never truly complete and that scholars must remain willing to reconsider their understanding when new evidence emerges.",
      "To Celestara, the vastness of the universe is not intimidating. It is an invitation to discover.",
    ],
    philosophy: "Knowledge develops through observation, evidence, critical thinking and intellectual humility.",
    expression: "Beyond every answer lies another extraordinary question.",
    welcome: "Look beyond the familiar, Explorer. The universe is filled with extraordinary questions, and there is room among the stars for yours.",
    destination: { href: "/schools/astral", label: "Visit Astral School" },
  },
];

export function guardianSection(guardian: Guardian) {
  return guardiansPath + "#" + guardian.slug;
}

export function findSchoolGuardian(school: SchoolId) {
  return guardians.find((guardian) => guardian.school === school);
}
