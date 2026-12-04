import type { CSSProperties } from "react";
import { guardianSection, guardiansPath, traditionsPath, type Guardian } from "@/content/guardians";
import { AcademyArtwork } from "./artwork";
import "./guardian.css";

export function GuardianIntroduction({ guardian }: { guardian: Guardian }) {
  const isGrandKeeper = guardian.school === undefined;

  return (
    <section className="guardian-introduction" aria-labelledby="guardian-introduction" style={{ "--guardian-accent": guardian.accent } as CSSProperties}>
      <div className="guardian-introduction-portrait">
        <AcademyArtwork artwork={guardian.portrait} kind="portrait" sizes="(max-width: 35rem) 12rem, 14rem" lazy />
      </div>
      <div>
        <header>
          <h2 id="guardian-introduction">{guardian.name}</h2>
          <p className="guardian-title">{isGrandKeeper ? guardian.title : guardian.honoraryTitle}</p>
        </header>
        <blockquote><p>“{guardian.welcome}”</p></blockquote>
        {!isGrandKeeper && <p className="guardian-expression">“{guardian.expression}”</p>}
        <nav className="guardian-links" aria-label="Guardian and academy stories">
          {isGrandKeeper ? (
            <>
              <a href={guardiansPath}>Meet the Guardians</a>
              <a href={traditionsPath}>History and Traditions</a>
            </>
          ) : <a href={guardianSection(guardian)}>Meet {guardian.name}</a>}
        </nav>
      </div>
    </section>
  );
}
