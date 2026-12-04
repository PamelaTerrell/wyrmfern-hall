import Link from "next/link";
import type { CSSProperties } from "react";
import { AcademyArtwork } from "@/components/academy/artwork";
import { AcademyFrame } from "@/components/academy/frame";
import { GuardianIntroduction } from "@/components/academy/guardian-introduction";
import { publicPageMetadata } from "@/app/seo";
import { estateMapPath } from "@/content/estate";
import { aurevandor } from "@/content/guardians";
import { academy, schools } from "@/content/schools";

const welcome = "Beyond these doors lie four extraordinary worlds of learning. Follow your curiosity and choose a school to explore.";

export const metadata = publicPageMetadata(
  "/great-hall",
  "The Great Hall | Wyrmfern Hall",
  "Enter the Great Hall and explore Fernling, Lantern, Wyrmkeeper, and Astral Schools.",
  academy.hall,
);

export default function GreatHallPage() {
  return (
    <AcademyFrame navigation="entrances">
      <header className="academy-hall-welcome">
        <h1>The Great Hall</h1>
        <p>{welcome}</p>
        <a className="academy-estate-link" href={estateMapPath}>Explore the Estate Map</a>
      </header>

      <div className="academy-hall-scene">
        <AcademyArtwork
          artwork={academy.hall}
          kind="scene"
          sizes="(max-width: 77rem) calc(100vw - clamp(2rem, 6vw, 5rem)), 72rem"
          highPriority
        />
        <nav aria-label="Illustrated doorways" className="academy-illustrated-doors">
          {schools.map((school) => (
            <Link
              key={school.id}
              href={`/schools/${school.slug}`}
              prefetch={false}
              aria-label={`Enter ${school.name} through its illustrated doorway`}
              className="academy-illustrated-door"
            >
              <span aria-hidden="true">✧</span>
            </Link>
          ))}
        </nav>
      </div>

      <nav className="academy-school-navigation" aria-labelledby="school-entrances">
        <h2 id="school-entrances" tabIndex={-1}>Choose a school</h2>
        <p>Suggested ages are a starting point. You’re welcome in every school.</p>
        <ul className="academy-entrances" role="list">
          {schools.map((school) => (
            <li key={school.id}>
              <Link
                href={`/schools/${school.slug}`}
                prefetch={false}
                className="academy-entrance"
                aria-labelledby={`entrance-${school.id}`}
                style={{
                  "--school-ink": school.accent.ink,
                  "--school-surface": school.accent.surface,
                } as CSSProperties}
              >
                <span className="academy-entrance-crest">
                  <AcademyArtwork artwork={school.crest} kind="crest" sizes="64px" decorative />
                </span>
                <span>
                  <span className="academy-school-name" id={`entrance-${school.id}`}>{school.name}</span>
                  <span className="academy-entrance-identity">{school.identity}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <GuardianIntroduction guardian={aurevandor} />
    </AcademyFrame>
  );
}
