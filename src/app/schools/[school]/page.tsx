import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { AcademyArtwork } from "@/components/academy/artwork";
import { AcademyFrame } from "@/components/academy/frame";
import { AdventureEntry } from "@/components/adventure/adventure-entry";
import { GuardianIntroduction } from "@/components/academy/guardian-introduction";
import { publicPageMetadata } from "@/app/seo";
import { findSchool, schools } from "@/content/schools";
import { adventurePath, findAdventure } from "@/content/adventures";
import { findSchoolGuardian } from "@/content/guardians";
import "@/components/adventure/adventure.css";

type SchoolPageProps = { params: Promise<{ school: string }> };

async function resolveSchool(params: SchoolPageProps["params"]) {
  const { school: slug } = await params;
  const school = findSchool(slug);

  if (!school) notFound();
  return school;
}

export function generateStaticParams() {
  return schools.map(({ slug }) => ({ school: slug }));
}

export async function generateMetadata({ params }: SchoolPageProps) {
  const school = await resolveSchool(params);
  return publicPageMetadata(
    `/schools/${school.slug}`,
    `${school.name} | Wyrmfern Hall`,
    school.welcome,
    school.environment.artwork,
  );
}

export default async function SchoolPage({ params }: SchoolPageProps) {
  const school = await resolveSchool(params);
  const adventures = school.adventureRefs.map(findAdventure).filter((adventure) => adventure !== undefined);
  const guardian = findSchoolGuardian(school.id);

  return (
    <AcademyFrame navigation="great-hall">
      <article
        style={{
          "--school-ink": school.accent.ink,
          "--school-surface": school.accent.surface,
        } as CSSProperties}
      >
        <div className="academy-school-lead">
          <header className="academy-school-welcome">
            <div className="academy-school-crest">
              <AcademyArtwork artwork={school.crest} kind="crest" sizes="128px" />
            </div>
            <p className="academy-identity">{school.identity}</p>
            <h1>{school.name}</h1>
            <p className="academy-motto">{school.motto}</p>
            <p className="academy-age">Suggested ages {school.ages.join("–")}</p>
            <p className="academy-introduction">{school.welcome}</p>
          </header>

          <figure className="academy-environment">
            <AcademyArtwork
              artwork={school.environment.artwork}
              kind="scene"
              sizes="(max-width: 52rem) calc(100vw - clamp(2rem, 6vw, 5rem)), (max-width: 77rem) 63vw, 48rem"
              highPriority
            />
            <figcaption><h2>{school.environment.name}</h2></figcaption>
          </figure>
        </div>

        <section className="academy-learning" aria-labelledby="learning-opportunities">
          <div>
            <h2 id="learning-opportunities">Learning opportunities</h2>
            <p>{adventures.length ? "Explore these subjects through stories and investigations." : "Adventures are being prepared around these subjects."}</p>
          </div>
          <ul className="academy-subjects">
            {school.subjects.map((subject) => <li key={subject}>{subject}</li>)}
          </ul>
        </section>
        {adventures.length > 0 && (
          <section className="adventure-school-shelf" aria-labelledby="school-adventures">
            <h2 id="school-adventures">Adventures Await</h2>
            {adventures.map((adventure) => (
              <div key={adventure.id} className="adventure-school-feature">
                <AcademyArtwork artwork={adventure.cover} kind="scene" sizes="(max-width: 48rem) 94vw, 30rem" />
                <div>
                  <p className="adventure-label">{adventure.subject} · {adventure.access}</p>
                  <h3>{adventure.title}</h3>
                  <p>{adventure.description}</p>
                  <p>Suggested ages {adventure.ages.join("–")} · About {adventure.minutes.join("–")} minutes</p>
                  {adventure.presentation ? (
                    <AdventureEntry adventure={adventure} path={adventurePath(adventure)} />
                  ) : (
                    <Link className="adventure-button" href={adventurePath(adventure)} prefetch={false}>Enter the Sleeping Garden adventure</Link>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}
        {guardian && <GuardianIntroduction guardian={guardian} />}
      </article>
    </AcademyFrame>
  );
}
