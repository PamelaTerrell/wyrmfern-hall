import Link from "next/link";
import { AdventureResource } from "@/components/adventure/resource";
import { ancientClock } from "@/content/adventures/ancient-clock";
import { ancientClockMetadata, clockPath } from "../adventure-metadata";

const title = "Family Learning Guide for the Ancient Clock";
export const metadata = ancientClockMetadata(title, "A Wyrmkeeper family guide to time calculations, gearing, pendulum physics and experimental design, with sources and safety guidance.", "/family-guide");

export default function ClockFamilyGuide() {
  return (
    <AdventureResource title={title} printLabel="Print the family guide" adventure={ancientClock}>
      <div className="clockwork-resource">
        <p>Thornevale guides learners through eight investigations in a fictional clock mystery. Ages 10–12 are suggested, and learners of other ages are welcome. Allow about 25–35 minutes. That estimate is pending validation with families, and the labs and print activities can be enjoyed separately.</p>
        <section>
          <h2>Learning objectives</h2>
          <ul>{ancientClock.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul>
          <p>Supporting skills include technical diagram reading, logical deduction, historical awareness and explaining what evidence supports.</p>
        </section>
        <section>
          <h2>Explore together</h2>
          <ul>
            <li>Ask how the hour hand moves between 8:50 and 9:35, then convert a familiar activity’s duration to seconds.</li>
            <li>Predict what changes when the driven gear has more teeth than the driver. Check predictions in both directions with the step buttons.</li>
            <li>Compare two lengths and discuss what would make a repeatable pendulum test. Ask why a timing result can differ from a theoretical prediction.</li>
            <li>Discuss which findings establish the replacement gear’s behavior and what remains to be checked in the fictional clock.</li>
          </ul>
          <p>Extend the activity with the <Link href={clockPath + "/journal"}>printable investigation journal</Link> or the <Link href={clockPath + "/experiment"}>adult-supervised pendulum experiment</Link>. An adult must prepare a stable low support, secure a lightweight nonbreakable bob and supervise throughout. Keep the area clear, and leave actual clocks and machinery assembled. The virtual lab is available when a safe physical setup is unavailable.</p>
        </section>
        <section className="clockwork-print-start">
          <h2>What the models represent</h2>
          <p>The gears model only the direction, displacement and pitch geometry of a pair of external gears with compatible teeth on fixed parallel axes. Tooth drawings are simplified. Real gears require engineering checks for tolerances, materials and loads and are subject to losses such as friction.</p>
          <p>The simple pendulum model uses an 8° starting angle, fixed gravity of 9.81 m/s² and no friction or air resistance. Length is measured to the center of the bob. In the small-angle model, a pendulum’s period depends on the square root of length and is independent of bob mass.</p>
          <p>Mechanical clocks existed before pendulum clocks. Seventeenth-century pendulum clocks improved reliable timekeeping by regulating it with a repeating swing. An energy source and an escapement are required to sustain and regulate a working pendulum clock.</p>
          <p>The academy and its repairs are fictional. Illustrated dials, manuscripts and decorative emblems are scenery. Use the separate diagrams and numerical descriptions for technical information.</p>
        </section>
        <section>
          <h2>Sources consulted</h2>
          <ul>
            <li><a href="https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum">OpenStax, College Physics 2e, The Simple Pendulum</a> for small-angle period, length and mass.</li>
            <li><a href="https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html">Carnegie Mellon University, Introduction to Mechanisms, Gears</a> for external contact, pitch circles and tooth-count ratios.</li>
            <li><a href="https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-revolution">NIST, A Revolution in Timekeeping</a> for the transition to pendulum-regulated clocks and the roles of drive force and escapements.</li>
            <li><a href="https://www.sciencebuddies.org/science-fair-projects/science-fair/variables-beginner">Science Buddies, What Are Variables?</a> for changing one independent variable and keeping conditions consistent.</li>
            <li><a href="https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study/national-curriculum-in-england-mathematics-programmes-of-study">Department for Education, Mathematics Programmes of Study</a> for age-appropriate examples of analog time reading and unit conversion.</li>
          </ul>
        </section>
      </div>
    </AdventureResource>
  );
}
