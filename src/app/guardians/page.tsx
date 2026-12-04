import type { CSSProperties } from "react";
import { publicPageMetadata } from "@/app/seo";
import { AcademyArtwork } from "@/components/academy/artwork";
import { AcademyFrame } from "@/components/academy/frame";
import { adventurePath, findGuardianAdventure } from "@/content/adventures";
import { councilArtwork, guardians, guardiansPath, traditionsPath } from "@/content/guardians";
import "@/components/academy/guardian.css";

export const metadata = publicPageMetadata(
  guardiansPath,
  "The Guardians of Wyrmfern Hall",
  "Meet the five fictional dragon guardians of Wyrmfern Hall and discover the stories and ideas that guide their schools.",
  councilArtwork,
);

export default function GuardiansPage() {
  return (
    <AcademyFrame navigation="great-hall">
      <article className="guardian-editorial">
        <header className="guardian-hero">
          <div>
            <h1>The Guardians of Wyrmfern Hall</h1>
            <p className="guardian-subtitle">Five guardians. A shared devotion to discovery.</p>
            <div className="guardian-prose">
              <p>Within the ancient halls of Wyrmfern, five extraordinary guardians preserve the academy’s knowledge, nurture its traditions and welcome generations of curious explorers.</p>
              <p>Each brings a different gift to our shared pursuit of understanding. Together, they remind us that wonder, curiosity, reasoning and wisdom belong to everyone.</p>
            </div>
          </div>
          <AcademyArtwork artwork={councilArtwork} kind="scene" sizes="(max-width: 56rem) 94vw, 43rem" highPriority />
        </header>

        <nav className="guardian-index guardian-links" aria-label="Guardian sections">
          {guardians.map(({ slug, name }) => <a key={slug} href={"#" + slug}>{name}</a>)}
        </nav>

        <div className="guardian-profiles">
          {guardians.map((guardian) => {
            const adventure = findGuardianAdventure(guardian.id);
            return (
              <section className="guardian-profile" key={guardian.id} aria-labelledby={guardian.slug} style={{ "--guardian-accent": guardian.accent } as CSSProperties}>
                <header className="guardian-profile-heading">
                  <h2 id={guardian.slug} tabIndex={-1}>{guardian.name}</h2>
                  <p className="guardian-title">{guardian.title}</p>
                  <p className="guardian-honor">{guardian.honoraryTitle}</p>
                </header>
                <div className="guardian-profile-portrait">
                  <AcademyArtwork artwork={guardian.portrait} kind="portrait" sizes="(max-width: 43rem) min(94vw, 25rem), 23rem" lazy />
                </div>
                <div className="guardian-profile-copy">
                  <div className="guardian-prose">
                    {guardian.history.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <blockquote className="guardian-quotation"><p>“{guardian.expression}”</p></blockquote>
                  <section className="guardian-principle">
                    <h3>Learning philosophy</h3>
                    <p>{guardian.philosophy}</p>
                  </section>
                  <a className="guardian-destination" href={guardian.destination.href}>{guardian.destination.label}</a>
                  {adventure && (
                    <nav className="guardian-links" aria-label={`${guardian.name}’s adventure`}>
                      <a href={adventurePath(adventure)}>{adventure.title}</a>
                    </nav>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        <nav className="guardian-links guardian-footer" aria-label="Continue exploring the academy">
          <a href={traditionsPath}>History and Traditions</a>
          <a href="/great-hall">Back to the Great Hall</a>
        </nav>
      </article>
    </AcademyFrame>
  );
}
