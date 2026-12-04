import { publicPageMetadata } from "@/app/seo";
import { AcademyArtwork } from "@/components/academy/artwork";
import { AcademyFrame } from "@/components/academy/frame";
import { aurevandor, councilArtwork, guardianSection, guardiansPath, traditionsPath } from "@/content/guardians";
import { explorerPromise, traditions } from "@/content/traditions";
import "@/components/academy/guardian.css";

const title = "The History and Traditions of Wyrmfern Hall";

export const metadata = publicPageMetadata(
  traditionsPath,
  title,
  "Discover the fictional founding of Wyrmfern Hall, the Council of Guardians, and five academy traditions that celebrate learning.",
  aurevandor.portrait,
);

export default function TraditionsPage() {
  return (
    <AcademyFrame navigation="great-hall">
      <article className="guardian-editorial traditions-page">
        <header className="traditions-heading">
          <h1>{title}</h1>
          <p className="guardian-subtitle">Where wonder becomes wisdom.</p>
        </header>

        <section className="traditions-founding" aria-labelledby="founding-heading">
          <div>
            <h2 id="founding-heading">The founding of Wyrmfern Hall</h2>
            <div className="guardian-prose">
              {aurevandor.history.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>Fernling, Lantern, Wyrmkeeper and Astral each make room for different questions and ways of learning. Together, the four schools pursue the same purpose: to share knowledge and help every curious mind grow.</p>
            </div>
            <a className="guardian-destination" href={guardianSection(aurevandor)}>Meet Aurevandor</a>
          </div>
          <AcademyArtwork artwork={aurevandor.portrait} kind="portrait" sizes="(max-width: 43rem) min(94vw, 25rem), 20rem" highPriority />
        </section>

        <section className="traditions-council" aria-labelledby="council-heading">
          <h2 id="council-heading">The Council of Guardians</h2>
          <p>In the stories of Wyrmfern Hall, the five guardians gather as a council. Each brings a different way of learning to their shared responsibility: preserving knowledge and encouraging discovery.</p>
          <AcademyArtwork artwork={councilArtwork} kind="scene" sizes="(max-width: 63rem) 94vw, 60rem" lazy />
          <a className="guardian-destination" href={guardiansPath}>Meet the Guardians</a>
        </section>

        <section className="traditions-list" aria-labelledby="traditions-heading">
          <h2 id="traditions-heading">Five academy traditions</h2>
          <dl>
            {traditions.map((tradition) => (
              <div key={tradition.id}>
                <dt>{tradition.title}</dt>
                <dd>{tradition.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="traditions-promise" aria-labelledby="promise-heading">
          <h2 id="promise-heading">The Explorer’s Promise</h2>
          <p>The promise is voluntary and open to anyone who would like to read it.</p>
          <blockquote>
            {explorerPromise.map((line) => <p key={line}>{line}</p>)}
          </blockquote>
        </section>

        <nav className="guardian-links guardian-footer" aria-label="Continue exploring the academy">
          <a href={guardiansPath}>Meet the Guardians</a>
          <a href="/great-hall">Back to the Great Hall</a>
        </nav>
      </article>
    </AcademyFrame>
  );
}
