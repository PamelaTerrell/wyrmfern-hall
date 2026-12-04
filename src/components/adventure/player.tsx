"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { AcademyArtwork } from "@/components/academy/artwork";
import type { Adventure, Chapter } from "@/content/adventures";
import { adventureSteps } from "@/content/adventures/steps";
import { HistoricalModels, ObservationRecord } from "./astronomy-diagrams";
import { PlanetaryOrbitLab, RetrogradeMotionLab } from "./astronomy-labs";
import { Certificate } from "./certificate";
import { ClockEvidence, GearLab, PendulumLab } from "./clockwork-labs";
import { Investigation } from "./investigation";
import { restoreProgress, saveProgress, startProgress, type Progress } from "./progress";
import { ScienceDiagram } from "./science-diagram";

const sceneSizes = "(max-width: 54rem) 94vw, 48rem";
const laboratories = {
  gears: GearLab,
  pendulums: PendulumLab,
  evidence: ClockEvidence,
  "astral-observations": ObservationRecord,
  "historical-models": HistoricalModels,
  "planetary-orbits": PlanetaryOrbitLab,
  retrograde: RetrogradeMotionLab,
};

function Journal({ chapters, solved, open }: { chapters: readonly Chapter[]; solved: string[]; open: boolean }) {
  const entries = chapters.filter((chapter) => chapter.evidence && chapter.investigations.every(({ id }) => solved.includes(id)));
  return (
    <details className="adventure-journal" open={open || undefined}>
      <summary>Discovery journal · {entries.length} {entries.length === 1 ? "entry" : "entries"}</summary>
      {entries.length ? (
        <dl>{entries.map((chapter) => (
          <div key={chapter.id}><dt>{chapter.title}</dt><dd>{chapter.evidence}</dd></div>
        ))}</dl>
      ) : (
        <p>Complete your first investigation to begin collecting evidence.</p>
      )}
    </details>
  );
}

export function AdventurePlayer({ adventure, path }: { adventure: Adventure; path: string }) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const { stage, solved } = progress ?? startProgress;
  const heading = useRef<HTMLHeadingElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef<"chapter" | "question" | null>(null);
  const { introduction, chapters, completion, achievement, presentation } = adventure;
  const earlyReader = Boolean(presentation) && !presentation?.theme;
  const wyrmkeeper = presentation?.theme === "wyrmkeeper";
  const theme = presentation ? ` ${presentation.theme ?? "fernling"}-adventure` : "";
  const chapterCount = chapters.length + (presentation && !presentation.completionInLastChapter ? 1 : 0);
  const completionArtwork = completion.artwork ?? (presentation?.completionInLastChapter ? chapters.at(-1)?.artwork : undefined);
  const steps = adventureSteps(adventure);
  const total = chapters.reduce((count, chapter) => count + chapter.investigations.length, 0);
  const step = steps[stage];
  const chapter = step?.chapter;
  const Laboratory = chapter?.laboratory && laboratories[chapter.laboratory];
  const readyToContinue = step?.investigations.every(({ id }) => solved.includes(id));
  const complete = stage === steps.length && solved.length === total;

  useLayoutEffect(() => {
    // Read the browser snapshot after hydration so the server and initial client markup agree.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(restoreProgress(adventure));
  }, [adventure]);

  useLayoutEffect(() => {
    if (progress) saveProgress(adventure, progress);
  }, [adventure, progress]);

  useLayoutEffect(() => {
    if (!focusHeading.current) return;
    (focusHeading.current === "question" ? questionHeading : heading).current?.focus();
    focusHeading.current = null;
  }, [stage]);

  function changeStage(next: number) {
    focusHeading.current = presentation && chapter && steps[next]?.chapter === chapter ? "question" : "chapter";
    setProgress((current) => ({ ...(current ?? startProgress), stage: next }));
  }

  function illuminate(id: string) {
    setProgress((current) => {
      const previous = current ?? startProgress;
      return previous.solved.includes(id) ? previous : { ...previous, solved: [...previous.solved, id] };
    });
  }

  function replay() {
    focusHeading.current = "chapter";
    setProgress(startProgress);
  }

  return (
    <article className={`garden-adventure${theme}`}>
      <header className="adventure-mast">
        <div>
          <p className="adventure-label">{presentation ? `${presentation.schoolLabel} · Adventure ${presentation.number}` : "Lantern School · Adventure 001"}</p>
          <h1>{adventure.title}</h1>
        </div>
        <p className="adventure-meta">{adventure.subject} · Ages {adventure.ages.join("–")} suggested · About {adventure.minutes.join("–")} minutes · {adventure.access}</p>
      </header>

      <section className="adventure-progress" aria-label="Investigation progress">
        <p role="status" aria-atomic="true">{presentation && "Discoveries completed: "}<strong>{solved.length} of {total}</strong>{!presentation && " investigation lanterns lit"}</p>
        <ol aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <li key={index} className={index < solved.length ? "adventure-lantern-lit" : undefined}>{earlyReader ? <span className="fernling-seed-symbol" /> : wyrmkeeper ? "⚙" : index < solved.length ? "✦" : "◇"}</li>
          ))}
        </ol>
      </section>

      {stage === -1 && (
        <>
          <div className="adventure-stage-lead">
            <header>
              <p className="adventure-label">{presentation?.location ?? "Woodland of Discovery"}</p>
              <h2 ref={heading} tabIndex={-1}>{introduction.title}</h2>
              {introduction.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </header>
            <AcademyArtwork artwork={introduction.artwork} kind="scene" sizes={sceneSizes} highPriority />
          </div>
          <section className="adventure-paper adventure-letter" aria-label="Letter from the Keeper">
            <p className="adventure-label">{presentation?.letterFrom ?? "From the Keeper of Lantern School"}</p>
            <p className="adventure-letter-salutation">{introduction.salutation}</p>
            {introduction.letter.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {introduction.closing && <p>{introduction.closing}</p>}
            <p className="adventure-signature">{introduction.signature}</p>
            <p className="adventure-letter-motto">{introduction.motto}</p>
            {introduction.postscript && <p>{introduction.postscript}</p>}
            <button type="button" className="adventure-button" onClick={() => changeStage(0)}>
              {solved.length ? "Return to the investigation" : presentation?.beginLabel ?? "Accept the Adventure"}
            </button>
            {earlyReader && <p className="fernling-adult-note">A grown-up can read with you. Take your time and ask for a hint whenever you like.</p>}
          </section>
        </>
      )}

      {chapter && (
        <>
          <div className={`adventure-stage-lead${chapter.artwork ? "" : " adventure-stage-text"}`}>
            <header>
              <p className="adventure-label">Chapter {step.index + 1} of {chapterCount}</p>
              <h2 ref={heading} tabIndex={-1}>{chapter.title}</h2>
              {chapter.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </header>
            {chapter.artwork && <AcademyArtwork artwork={chapter.artwork} kind="scene" sizes={sceneSizes} highPriority />}
          </div>
          <div className="adventure-paper adventure-chapter" key={chapter.id}>
            {Laboratory && <Laboratory />}
            {chapter.discovery && (
              <section aria-label="Scientific discovery">
                <h3>Scientific discovery</h3>
                {chapter.discovery.map((line) => <p key={line}>{line}</p>)}
                {chapter.diagram && <ScienceDiagram diagram={chapter.diagram} />}
                {chapter.vocabulary && (
                  <details className="adventure-vocabulary">
                    <summary>Field vocabulary</summary>
                    <dl>{chapter.vocabulary.map(([term, meaning]) => (
                      <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>
                    ))}</dl>
                  </details>
                )}
              </section>
            )}
            {!presentation && <Journal chapters={chapters} solved={solved} open={stage === steps.length - 1} />}
            {step.investigations.map((question) => (
              <Investigation key={question.id} question={question} solved={solved.includes(question.id)} onSolve={() => illuminate(question.id)} earlyReader={earlyReader} focusHeading={Boolean(presentation)} headingRef={questionHeading} />
            ))}
            {!readyToContinue && <p className="adventure-next-note">{presentation ? "Make this discovery to continue." : "Complete the investigations in this chapter to continue."}</p>}
            <div className="adventure-actions adventure-stage-actions">
              <button type="button" className="adventure-button adventure-secondary" onClick={() => changeStage(stage - 1)}>
                {stage === 0 ? "Review the letter" : presentation ? "Previous discovery" : "Previous chapter"}
              </button>
              <button
                type="button"
                className="adventure-button"
                disabled={!readyToContinue}
                onClick={() => changeStage(stage + 1)}
              >
                {presentation ? stage === steps.length - 1 ? presentation.finishLabel ?? "Visit the Garden of New Beginnings" : "Continue" :
                  stage === steps.length - 1 ? "Reveal the Awakened Garden" : "Continue to the next chapter"}
              </button>
            </div>
          </div>
        </>
      )}

      {complete && (
        <>
          <div className={`adventure-stage-lead${completionArtwork ? "" : " adventure-stage-text"}`}>
            <header>
              <p className="adventure-label">{presentation ? `Chapter ${chapterCount} of ${chapterCount}` : "All seven lanterns are alight"}</p>
              <h2 ref={heading} tabIndex={-1}>{completion.title}</h2>
              {completion.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </header>
            {completionArtwork && <AcademyArtwork artwork={completionArtwork} kind="scene" sizes={sceneSizes} highPriority />}
          </div>
          <Certificate achievement={achievement} adventureTitle={adventure.title} />
          <div className="adventure-paper adventure-review">
            {!presentation && <Journal chapters={chapters} solved={solved} open={false} />}
            <div className="adventure-actions">
              <button type="button" className="adventure-button adventure-secondary" onClick={() => changeStage(steps.length - 1)}>
                Review chapters
              </button>
              <button type="button" className="adventure-button" onClick={replay}>Replay adventure</button>
            </div>
          </div>
        </>
      )}

      <nav className="adventure-resources-links" aria-label="Family resources">
        {adventure.resources.map((resource) => (
          <Link key={resource.slug} href={`${path}/${resource.slug}`} prefetch={false}>{resource.label}</Link>
        ))}
      </nav>
      {stage === -1 && <p className="adventure-session-note">This tab can remember your progress when you refresh. Replaying starts a new investigation.</p>}
    </article>
  );
}
