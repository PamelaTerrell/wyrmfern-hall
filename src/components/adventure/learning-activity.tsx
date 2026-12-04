"use client";

import { useState } from "react";
import type { Activity } from "@/content/adventures/types";
import { LearningSequence, SeedGroup } from "./learning-figures";

function CountSeeds({ count }: { count: number }) {
  const [counted, setCounted] = useState<number[]>([]);
  return (
    <div className="learning-display">
      <p>Try tapping each seed as you count.</p>
      <ol className="learning-seeds learning-count" aria-label="Seeds to count" role="list">
        {Array.from({ length: count }, (_, index) => (
          <li key={index}>
            <button type="button" aria-label={`Count seed ${index + 1}`} aria-pressed={counted.includes(index)}
              onClick={() => setCounted((previous) => previous.includes(index) ? previous : [...previous, index])}>
              <span className="learning-seed" aria-hidden="true" />
              {counted.includes(index) && <span className="learning-check" aria-hidden="true">✓</span>}
            </button>
          </li>
        ))}
      </ol>
      <p className="learning-count-status" role="status">{counted.length} counted</p>
    </div>
  );
}

export function LearningActivity({ activity, solved }: { activity: Activity; solved: boolean }) {
  switch (activity.kind) {
    case "count":
      return solved ? <SeedGroup count={activity.count} label="Counted seeds" /> : <CountSeeds count={activity.count} />;
    case "compare":
      return <div className="learning-trays">
        {activity.trays.map((count, index) => {
          const label = index === 0 ? "Tray A" : "Tray B";
          return <div key={label}><strong>{label}</strong><SeedGroup count={count} label={label + " seeds"} /></div>;
        })}
      </div>;
    case "pattern":
      return <LearningSequence figures={activity.figures} blank label="Pattern to finish" />;
    case "sequence":
      return solved ? <LearningSequence figures={activity.figures} label="Bean growth in order" /> : null;
  }
}
