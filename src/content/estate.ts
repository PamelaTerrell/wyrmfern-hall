import { adventurePath } from "./adventures";
import { sleepingGarden } from "./adventures/sleeping-garden";
import type { Artwork } from "./schools";

export const estateMapPath = "/estate-map";

export const estateArtwork = {
  src: "/images/wyrmfern-estate-map.png",
  width: 1536,
  height: 1024,
  alt: "A gold-framed map of the Wyrmfern Estate at sunset, with the central castle above gardens, woodland paths, bridges, and a lake",
} satisfies Artwork;

type Landmark = {
  id: string;
  name: string;
  description: string;
  position: readonly [x: number, y: number];
};

export type EstateDestination = Landmark & (
  | { status: "available"; href: string; entrance: string; adventure?: { href: string; name: string } }
  | { status: "future" }
);

export const estateDestinations: readonly EstateDestination[] = [
  {
    id: "great-hall", name: "The Great Hall", position: [52.2, 24.6],
    description: "At the heart of Wyrmfern Hall, four paths meet beneath the watchful gaze of its golden guardians.",
    status: "available", href: "/great-hall", entrance: "Enter the Great Hall",
  },
  {
    id: "enchanted-gardens", name: "The Enchanted Gardens", position: [29.5, 33.2],
    description: "Among winding pathways and ancient trees, the smallest discoveries often reveal the greatest wonders.",
    status: "available", href: "/schools/fernling", entrance: "Visit Fernling School",
  },
  {
    id: "woodland-of-discovery", name: "The Woodland of Discovery", position: [82, 56.5],
    description: "Beyond the lantern-lit woodland paths, curious explorers investigate the extraordinary secrets of the natural world.",
    status: "available", href: "/schools/lantern", entrance: "Visit Lantern School",
    adventure: { href: adventurePath(sleepingGarden), name: sleepingGarden.title },
  },
  {
    id: "grand-library", name: "The Grand Library", position: [41.9, 51.6],
    description: "Within its towering shelves rest centuries of knowledge, forgotten questions and mysteries awaiting thoughtful minds.",
    status: "available", href: "/schools/wyrmkeeper", entrance: "Visit Wyrmkeeper School",
  },
  {
    id: "celestial-observatory", name: "The Celestial Observatory", position: [75.2, 27.4],
    description: "Beneath the sapphire dome, explorers look beyond the familiar world toward the wonders of the universe.",
    status: "available", href: "/schools/astral", entrance: "Visit Astral School",
  },
  {
    id: "forgotten-tower", name: "The Forgotten Tower", position: [87.6, 14.1],
    description: "High above the woodland stands a silent tower. Its history remains a mystery awaiting discovery.",
    status: "future",
  },
  {
    id: "silvermere", name: "Silvermere", position: [63.3, 87.3],
    description: "A quiet lake reflects the changing skies. What wonders might lie beneath its shimmering surface?",
    status: "future",
  },
  {
    id: "moonstone-bridge", name: "Moonstone Bridge", position: [54.5, 72.5],
    description: "Generations of explorers have crossed this ancient bridge, each carrying questions of their own.",
    status: "future",
  },
  {
    id: "forgotten-ruins", name: "The Forgotten Ruins", position: [15.6, 71.8],
    description: "Time has softened these ancient stones, but their stories have not yet been forgotten.",
    status: "future",
  },
];
