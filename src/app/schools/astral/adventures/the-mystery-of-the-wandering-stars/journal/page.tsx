import type { ReactNode } from "react";
import { HistoricalModels, ObservationRecord, OrbitDiagram, RetrogradeChart } from "@/components/adventure/astronomy-diagrams";
import { AdventureResource } from "@/components/adventure/resource";
import { wanderingStars } from "@/content/adventures/wandering-stars";
import { wanderingStarsMetadata } from "../adventure-metadata";

const title = "Celestial Investigator’s Journal";
export const metadata = wanderingStarsMetadata(title, "A printable astronomy journal with synthetic observations, historical models, orbital calculations, retrograde evidence and worked answers.", "/journal");

const glossary = [
  ["Apparent longitude", "An angle along the sky’s reference circle as seen from an observer’s position."],
  ["Astronomical unit (AU)", "A length defined as exactly 149,597,870,700 meters."],
  ["Epicycle", "A small circle whose center moves on another path, used in historical planetary models."],
  ["Frame of reference", "The viewpoint and coordinates used to describe position and motion."],
  ["Geocentric and heliocentric", "Earth-centered and Sun-centered, respectively."],
  ["Opposition", "Here, when Earth lies between the Sun and Mars along the same line in the orbital plane."],
  ["Orbital period", "The time needed to complete an orbit."],
  ["Prograde and retrograde", "Here, apparent eastward and westward motion against the background stars."],
  ["Semimajor axis", "Half the longest diameter of an ellipse."],
  ["Sightline", "The direction from an observer through the object being observed."],
];

function Prompt({ children }: { children: ReactNode }) {
  return <div className="astral-prompt"><p>{children}</p><div className="astral-writing" aria-hidden="true" /></div>;
}

export default function CelestialJournal() {
  return (
    <AdventureResource title={title} printLabel="Print the investigator’s journal" adventure={wanderingStars}>
      <div className="astral-resource">
        <p>Celestara asks you to investigate a reversal recorded among the stars. Work on paper and refer to the labeled evidence alongside each exercise.</p>
        <ObservationRecord />
        <Prompt>Which seven-day interval first shows decreasing longitude? Record the two values and the direction of motion.</Prompt>
        <Prompt>Which is an observation, “the longitude decreased by 1°” or “our line of sight changed”? Explain the difference.</Prompt>

        <section className="astral-print-start">
          <h2>Historical models and orbital mathematics</h2>
          <HistoricalModels />
          <Prompt>Describe the difference between the two model centers. Why did the phases of Venus challenge the traditional Ptolemaic arrangement while leaving room for the Tychonic model?</Prompt>
          <Prompt>Use the approximate reference periods of 365.25 days for Earth and 687 days for Mars. How many Earth years does one Martian orbit take? Include your units.</Prompt>
          <Prompt>Use the simplified relation P² = a³ to estimate the period for a semimajor axis of 9 AU. Show how you obtained the positive period.</Prompt>
        </section>

        <section className="astral-print-start">
          <h2>A changing point of view</h2>
          <div className="astral-perspectives">
            <div><h3>Model day 0</h3><OrbitDiagram day={0} sightline /></div>
            <div><h3>Model day +25</h3><OrbitDiagram day={25} sightline /></div>
          </div>
          <p>Trace the Earth-to-Mars line in each model diagram and compare its direction. The plotted planets stay on their own paths.</p>
          <RetrogradeChart day={25} />
          <Prompt>Is the longitude rising or falling by model day +60? Explain how you can tell. What do the diagrams show about Mars’s direction around the Sun?</Prompt>
        </section>

        <section className="astral-print-start">
          <h2>Write a scientific conclusion</h2>
          <Prompt>Make a claim about apparent retrograde motion. Support it with the synthetic observations and the model-generated sightline. Explain why those two sources of evidence have different roles.</Prompt>
          <Prompt>Which limitation matters most if someone wants to predict the real night sky? What new evidence or refinement would help you test the explanation?</Prompt>
          <h2>Glossary</h2>
          <dl className="astral-glossary">{glossary.map(([term,definition])=><div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
        </section>

        <section className="astral-print-start">
          <h2>Worked answer key</h2>
          <ol>
            <li>Day 14 to day 21 is the first decrease, from 117° to 116°. Decreasing longitude represents westward apparent motion. The measured change is an observation. A changed sightline is an explanation to test.</li>
            <li>A traditional geocentric model centers Earth. A heliocentric model centers the planetary system on the Sun. The gibbous phases of Venus conflict with the traditional arrangement. Tycho’s model permits Venus to orbit the Sun and can account for those phases while retaining a central Earth.</li>
            <li>687 days ÷ 365.25 days per Earth year ≈ 1.88 Earth years. At 9 AU, P² = 9³ = 729, so the positive square root gives 27 Earth years for the simplified same-central-mass model.</li>
            <li>By day +60 the longitude is rising again after its westward interval. Mars continues in the same direction around the Sun. The Earth-to-Mars sightline changes because both planets move.</li>
            <li>A supported claim connects the east-to-west switch in the invented record with the changing model sightline. Neither resource is an ephemeris. Using real observations and more accurate orbital shapes, inclinations, and initial positions would better test a sky prediction. Reflections and proposed tests will vary.</li>
          </ol>
        </section>
      </div>
    </AdventureResource>
  );
}
