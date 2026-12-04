import Link from "next/link";
import { AdventureResource } from "@/components/adventure/resource";
import { wanderingStars } from "@/content/adventures/wandering-stars";
import { earth, mars, synodicDays } from "@/content/adventures/orbital-math";
import { starsPath, wanderingStarsMetadata } from "../adventure-metadata";

const title = "Astral Family Learning Guide";
export const metadata = wanderingStarsMetadata(title, "A printable family guide to astronomy, historical models, orbital mathematics, safe observing and the limits of the Astral laboratories.", "/family-guide");

export default function AstralFamilyGuide() {
  return (
    <AdventureResource title={title} printLabel="Print the family guide" adventure={wanderingStars}>
      <div className="astral-resource">
        <p>In this fictional mystery, Astral guardian Celestara helps an explorer explain why Mars can appear to reverse course among the distant stars. Ages 13–16 are suggested, with flexible access. Allow about 35–45 minutes for the adventure. The estimate is pending family validation.</p>
        <section>
          <h2>Learning objectives</h2>
          <ul>{wanderingStars.objectives.map(objective=><li key={objective}>{objective}</li>)}</ul>
          <p>Pause to ask which statements describe observations and which propose explanations. Reading a graph, making a prediction, and detecting a limit of a model are distinct skills.</p>
        </section>
        <section>
          <h2>Discuss and extend</h2>
          <ul>
            <li>Compare Galileo’s Venus evidence with the predictions of Ptolemy and Tycho. What does a measurement rule out, and what possibilities remain?</li>
            <li>Ask why a back-and-forth pattern in longitude can coexist with continued Sun-centered motion in the same direction.</li>
            <li>Try using Kepler’s relation to predict the period of another fictional planet and explain your units.</li>
            <li>Optional extension: the two planets’ relative alignment repeats about every {Math.round(synodicDays(earth.period,mars.period))} days in the model. Compare 1 ÷ |1/365.25 − 1/687| with either planet’s orbital period.</li>
          </ul>
          <p>Use the <Link href={starsPath+"/journal"}>investigator’s journal</Link> and <Link href={starsPath+"/observation-project"}>observation project</Link> as optional extensions. Use the indoor plan when time, weather, mobility, or safe access makes outdoor work impractical. An adult must supervise nighttime observations. Stay in familiar, safe surroundings. Never look directly at the Sun or aim optical equipment at it.</p>
        </section>
        <section className="astral-print-start">
          <h2>Where the models apply</h2>
          <p>The academy and its illustrations are fictional. The orbital values are approximate astronomical references, the first chapter’s table is synthetic, and the laboratory values are model outputs. None of those teaching charts is a prediction of what will appear in a particular sky on a particular date.</p>
          <p>The laboratories use circular, coplanar orbits, uniform angular motion, and illustrative initial positions. The Sun is the fixed center of the model. The simplified Kepler relation assumes a common dominant solar mass, AU, and Earth years. Real orbits have eccentricity, inclination, and gravitational interactions.</p>
          <p>The retrograde laboratory calculates a direction from Earth to Mars using a difference of positions and atan2. A changing sightline makes longitude decrease temporarily. An angle can cross 0° without reversing. Real sky paths can show loops or other shapes, including effects this one-coordinate chart omits.</p>
        </section>
        <section>
          <h2>Sources consulted</h2>
          <ul>
            <li><a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html">NASA Mars Fact Sheet</a> for Earth and Mars orbital distances, periods, and the synodic comparison.</li>
            <li><a href="https://syrte.obspm.fr/IAU_resolutions/IAUResol_2012.html">IAU 2012 Resolution B2</a> for the exact astronomical unit in meters.</li>
            <li><a href="https://openstax.org/books/astronomy-2e/pages/2-2-ancient-astronomy">OpenStax Ancient Astronomy</a> for traditions of observation, epicycles, and the moving sightline explanation for retrograde motion.</li>
            <li><a href="https://openstax.org/books/astronomy-2e/pages/2-4-the-birth-of-modern-astronomy">OpenStax The Birth of Modern Astronomy</a> and <a href="https://www.physics.unlv.edu/~jeffery/astro/ptolemy/venus_phases.html">UNLV Phases of Venus</a> for Copernican geometry, Galileo’s observations, and the Tychonic alternative.</li>
            <li><a href="https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion">OpenStax The Laws of Planetary Motion</a> and <a href="https://openstax.org/books/astronomy-2e/pages/3-3-newtons-universal-law-of-gravitation">Newton’s Universal Law of Gravitation</a> for elliptical orbits, Kepler’s third law and the gravitational explanation of orbital motion.</li>
            <li><a href="https://science.nasa.gov/eclipses/safety/">NASA Eclipse Viewing Safety</a> for direct solar exposure and hazards from optical instruments. This optional activity observes the night sky only.</li>
          </ul>
        </section>
      </div>
    </AdventureResource>
  );
}
