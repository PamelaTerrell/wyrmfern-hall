import type { LearningFigure } from "@/content/adventures/types";

const labels: Record<LearningFigure, string> = {
  circle: "Circle", triangle: "Triangle", square: "Square", acorn: "Acorn", leaf: "Leaf",
  flower: "Flower", food: "Stored acorns", song: "Music notes", stones: "Stones",
  water: "Watering can", glitter: "Glitter", bean: "Bean seed", root: "Bean with its first root",
  seedling: "Young bean seedling with leaves",
};

export function LearningIcon({ figure }: { figure: LearningFigure }) {
  const icons: Record<LearningFigure, React.ReactNode> = {
    circle: <circle cx="32" cy="32" r="20" fill="#f4d59d" />,
    triangle: <path d="M32 10 55 51H9Z" fill="#d8e4b6" />,
    square: <rect x="13" y="13" width="38" height="38" fill="#efd3a5" />,
    acorn: <><path d="M19 27C18 45 26 53 32 56c6-3 14-11 13-29" fill="#d9a55d"/><path d="M15 28c0-16 34-16 34 0Z" fill="#a57243"/><path d="M32 16c0-4 4-5 6-6"/></>,
    leaf: <><path d="M15 47C8 23 30 17 52 11c2 25-12 44-37 36Z" fill="#9ab45d"/><path d="M12 52 45 19M23 41l-3-12m11 5 10 1" fill="none"/></>,
    flower: <><path d="M32 37v18m0-8c-9-9-15-7-18-7m18 9c5-7 12-8 16-8"/><path d="M32 14c8-12 17-4 13 4 13 1 12 14 2 17 2 10-10 14-15 6-7 9-19 4-16-6-10-3-11-15 2-17-4-8 6-16 14-4Z" fill="#d8adbd"/><circle cx="32" cy="27" r="6" fill="#e7ba59"/></>,
    food: <><path d="M12 30h40c-1 16-9 22-20 22S13 46 12 30Z" fill="#cead78"/><path d="M17 29c-3-11 10-14 13-4 2-15 15-17 17 4" fill="#b98346"/></>,
    song: <><path d="M23 43V17l26-6v26m-26-9 26-6" fill="none"/><ellipse cx="16" cy="45" rx="7" ry="5" fill="#d7b36c"/><ellipse cx="42" cy="39" rx="7" ry="5" fill="#d7b36c"/></>,
    stones: <><path d="M8 48l8-13 15-2 8 15Zm26 0 6-12 12 1 5 11ZM21 32l7-12 14-3 6 15Z" fill="#c2b6a3"/></>,
    water: <><path d="M15 29h27l-4 19H19Zm27 5 11-14 5 3-14 19M15 31c-14-12-12 17 2 12M21 29l3-8h12l3 8" fill="#a8c6c7"/><path d="M55 15l2-4m2 6 3-2" fill="none"/></>,
    glitter: <path d="m32 9 3 10 10 3-10 3-3 10-3-10-10-3 10-3Zm-14 27 2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm30 0 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#e7ba59"/>,
    bean: <path d="M20 49C6 41 11 23 25 16c16-9 31 2 25 14-3 7-11 3-16 7s-6 17-14 12Z" fill="#d9a16f"/>,
    root: <><path d="M20 38C9 33 13 20 24 14c12-6 26 2 21 11-3 6-9 2-14 6s-5 10-11 7Z" fill="#d9a16f"/><path d="M29 32c-2 12 7 11 7 22m0-4 5-6m-6 3-5-3" fill="none"/></>,
    seedling: <><path d="M7 43h50M32 54V21m0 30-8-3m9 2 8-3" fill="none"/><path d="M31 28C20 28 12 24 12 15c12-1 20 3 19 13Zm2-8c0-8 8-12 19-11-2 9-8 13-19 11Z" fill="#9ab45d"/></>,
  };

  return <svg className="learning-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">{icons[figure]}</svg>;
}

export function LearningSequence({ figures, blank = false, label }: { figures: readonly LearningFigure[]; blank?: boolean; label: string }) {
  return (
    <ol className="learning-sequence" aria-label={label} role="list">
      {figures.map((figure, index) => (
        <li key={index} aria-label={labels[figure]}><LearningIcon figure={figure} /><span className="sr-only">{labels[figure]}</span></li>
      ))}
      {blank && <li className="learning-blank" aria-label="Missing picture">?</li>}
    </ol>
  );
}

export function SeedGroup({ count, label }: { count: number; label: string }) {
  return (
    <ol className="learning-seeds" aria-label={label} role="list">
      {Array.from({ length: count }, (_, index) => <li key={index}><span className="learning-seed" aria-hidden="true" /><span className="sr-only">Seed {index + 1}</span></li>)}
    </ol>
  );
}
