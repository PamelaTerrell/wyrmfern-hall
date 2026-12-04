import { AnalogClock, GearPair } from "@/components/adventure/clockwork-diagrams";
import { AdventureResource } from "@/components/adventure/resource";
import { ancientClock } from "@/content/adventures/ancient-clock";
import { ancientClockMetadata } from "../adventure-metadata";

const title = "Clockmaker’s Investigation Journal";
export const metadata = ancientClockMetadata(title, "A printable Wyrmkeeper journal with analog clocks, time conversions, gear diagrams, pendulum predictions and worked solutions.", "/journal");

const glossary = [
  ["Gear", "A toothed wheel that transmits motion."],
  ["Tooth", "A projection that engages with a gap on a mating gear."],
  ["Driving gear", "The gear that supplies motion to the pair."],
  ["Driven gear", "The gear that receives motion from the driver."],
  ["Gear ratio", "Here, driven tooth count divided by driving tooth count."],
  ["Pendulum", "An object suspended from a pivot that can swing back and forth."],
  ["Period", "The time taken for one complete cycle."],
  ["Oscillation", "One complete back-and-forth motion."],
  ["Variable", "A quantity or condition that may change."],
  ["Hypothesis", "A testable idea about what may happen and why."],
  ["Evidence", "Observations or measurements that can support or challenge an explanation."],
];

function Prompt({ children }: { children: React.ReactNode }) {
  return <div className="clockwork-prompt"><p>{children}</p><div className="clockwork-writing" aria-hidden="true" /></div>;
}

export default function ClockJournal() {
  return (
    <AdventureResource title={title} printLabel="Print the investigation journal" adventure={ancientClock}>
      <div className="clockwork-resource">
        <p>Work through these exercises on paper. The diagrams and records below give you everything you need.</p>
        <section>
          <h2>1. Read and measure time</h2>
          <div className="clockwork-clock-exercises">
            <figure><AnalogClock hour={4} minute={15} description="Clock A. Long hand on 3. Short hand a quarter of the way from 4 to 5." /><figcaption>Clock A</figcaption></figure>
            <figure><AnalogClock hour={4} minute={50} description="Clock B. Long hand on 10. Short hand just before 5." /><figcaption>Clock B</figcaption></figure>
          </div>
          <Prompt>Write the times shown by A and B. If both were in the afternoon, how much time passed between the two readings?</Prompt>
          <Prompt>A test starts at 9:48 a.m. and ends at 10:12 a.m. How many minutes did it take? Show the intervals you added.</Prompt>
          <Prompt>Convert 1 hour and 5 minutes to minutes. Convert 3 minutes and 20 seconds to seconds.</Prompt>
        </section>
        <section className="clockwork-print-start">
          <h2>2. Predict how machines move</h2>
          <figure><GearPair teeth={18} description="A 12-tooth driving gear meshes externally with an 18-tooth driven gear." /><figcaption>External gears: 12-tooth driver (left) and 18-tooth driven gear (right).</figcaption></figure>
          <Prompt>The driver makes three clockwise turns. Give the driven-to-driver ratio, then work out the driven gear’s direction and number of turns.</Prompt>
          <Prompt>Predict which takes longer to complete one oscillation, a 25 cm or a 100 cm pendulum. If the shorter period is about one second, estimate the longer period.</Prompt>
          <Prompt>To test your prediction, what will you change and measure? Name two conditions you will keep the same.</Prompt>
        </section>
        <section className="clockwork-print-start">
          <h2>3. Read the evidence</h2>
          <p>Fictional maintenance records say a 12-tooth gear should drive a 24-tooth gear. A check found that the power source and pendulum had passed inspection. The driven gear had broken teeth.</p>
          <Prompt>A test after replacement records four clockwise turns of the driver and two counterclockwise turns of the driven gear. What does that result support? What could it leave unresolved?</Prompt>
          <Prompt>If the driven gear stops again, what would you ask the academy clockkeeper to inspect next, and why? Keep the fictional machine switched off during any inspection.</Prompt>
          <Prompt>Which discovery made you reconsider an idea? Explain your thinking or sketch the change you noticed.</Prompt>
        </section>
        <section className="clockwork-print-start">
          <h2>Glossary</h2>
          <dl className="clockwork-glossary">{glossary.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
          <h2>Worked answer key</h2>
          <ol>
            <li>A reads 4:15 and B reads 4:50. Subtract 15 from 50 to find 35 minutes. From 9:48 to 10:00 is 12 minutes and from 10:00 to 10:12 is another 12, for 24 minutes. One hour and five minutes is 60 + 5 = 65 minutes. Three minutes and 20 seconds is 3 × 60 + 20 = 200 seconds.</li>
            <li>The ratio is 18:12 = 3:2. Three driver turns × 12/18 gives two counterclockwise turns. The 100 cm pendulum is four times as long, so its period is about double, or two seconds. Change length, measure time per oscillation and keep conditions such as the bob and release angle the same.</li>
            <li>The four-to-two turns and opposite directions support the intended gear relationship. They leave the rest of the clock’s condition unresolved. Asking the fictional clockkeeper to check tooth damage or whether the gears still mesh and fit the fixed shafts is reasonable because an interruption in the pair can stop transmitted motion. Reflections will vary.</li>
          </ol>
        </section>
      </div>
    </AdventureResource>
  );
}
