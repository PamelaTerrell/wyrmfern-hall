import { publicPageMetadata } from "@/app/seo";
import { AcademyArtwork } from "@/components/academy/artwork";
import { EstateExplorer } from "@/components/academy/estate-explorer";
import { AcademyFrame } from "@/components/academy/frame";
import { estateArtwork, estateDestinations, estateMapPath } from "@/content/estate";
import "./estate-map.css";

export const metadata = publicPageMetadata(
  estateMapPath,
  "The Wyrmfern Estate | Wyrmfern Hall",
  "Explore the illustrated Wyrmfern Estate, from the Great Hall and its four schools to Silvermere and the Forgotten Tower.",
  estateArtwork,
);

export default function EstateMapPage() {
  return (
    <AcademyFrame navigation="great-hall">
      <article className="estate-map">
        <header className="estate-introduction">
          <div>
            <h1>The Wyrmfern Estate</h1>
            <p className="estate-subtitle">Every path leads to discovery.</p>
          </div>
          <div className="estate-inscription">
            <p>Beyond these halls lie paths yet travelled, mysteries yet solved, and wonders yet understood.</p>
            <p>Follow your curiosity, Explorer, for every path leads to discovery.</p>
          </div>
        </header>

        <EstateExplorer destinations={estateDestinations}>
          <AcademyArtwork
            artwork={estateArtwork}
            kind="scene"
            sizes="(max-width: 77rem) calc(100vw - clamp(2rem, 6vw, 5rem)), 72rem"
            highPriority
          />
        </EstateExplorer>
      </article>
    </AcademyFrame>
  );
}
