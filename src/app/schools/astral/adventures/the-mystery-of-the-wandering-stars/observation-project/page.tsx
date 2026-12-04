import { RetrogradeChart, RetrogradeObservations } from "@/components/adventure/astronomy-diagrams";
import { AdventureResource } from "@/components/adventure/resource";
import { wanderingStars } from "@/content/adventures/wandering-stars";
import { wanderingStarsMetadata } from "../adventure-metadata";

const title = "Night Sky Observation Project";
export const metadata = wanderingStarsMetadata(title, "A flexible, adult-supervised astronomy project with a printable sky log and a complete indoor alternative using model data.", "/observation-project");

export default function ObservationProject() {
  return (
    <AdventureResource title={title} printLabel="Print the project and observation log" adventure={wanderingStars}>
      <div className="astral-resource">
        <p>Choose an optional outdoor or indoor study. Two to four weeks can provide several opportunities to observe outdoors, depending on conditions. A specific planet or a retrograde interval may be invisible or outside that window. Real retrograde motion can take much longer to observe.</p>
        <section>
          <h2>Outdoor observations with an adult</h2>
          <ol>
            <li>With an adult, choose a suitable visible object. If you are unsure of its identity, give it a simple label in your paper notes and record the uncertainty.</li>
            <li>On a suitable night, record the date, local time, weather, and visibility on paper. From the same safe spot when practical, sketch the object and a recognizable pattern of nearby stars. Mark the reference pattern on each sketch.</li>
            <li>Try comparable observation times and record any changes in conditions. Compare repeated sketches. Separate what you saw from what you think explains it.</li>
            <li>If clouds, glare, or uncertain identification prevent a comparison, log that limitation. Collect more observations only when conditions are safe.</li>
          </ol>
          <h3>Nighttime and solar safety</h3>
          <ul>
            <li>An adult must supervise outdoor nighttime observations. Stay in a safe, familiar place away from roads, isolated locations, rooftops, and unsafe terrain. Dress for conditions and stop if weather, visibility, or surroundings become unsafe.</li>
            <li>Never look directly at the Sun. Never aim binoculars, telescopes, or other optical equipment toward the Sun.</li>
            <li>Use unaided eyes for this activity. Equipment purchases, photography, location sharing, and personal information are unnecessary. Keep the paper log with your family.</li>
          </ul>
        </section>
        <section className="astral-print-start">
          <h2>Paper observation log</h2>
          <div className="astral-table-wrap" role="region" tabIndex={0} aria-label="Blank observation log">
            <table className="astral-worksheet">
              <caption>Outdoor observations</caption>
              <thead><tr>{["Date","Local time","Object label","Weather and visibility","Sketch or relative position","Uncertainty"].map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
              <tbody>{Array.from({length:6},(_,index)=><tr key={index}>{Array.from({length:6},(_,column)=><td key={column} />)}</tr>)}</tbody>
            </table>
          </div>
          <p>Use extra paper for sketches if needed. What observations can you compare directly? Could sketch scale, sky visibility, or an uncertain reference star explain a difference?</p>
          <div className="astral-writing" aria-hidden="true" />
          <div className="astral-writing" aria-hidden="true" />
        </section>
        <section className="astral-print-start">
          <h2>Complete indoor alternative</h2>
          <p>Use the chart and model-generated values below. They are outputs from the circular laboratory model around an illustrative opposition, with no connection to current sky conditions. Use the continuous longitude column to compare across the 0° boundary.</p>
          <RetrogradeChart day={0} />
          <RetrogradeObservations />
          <ol>
            <li>Compare the early, middle, and late readings. Record where the longitude increases and where it decreases.</li>
            <li>Find two readings with nearly zero angular rate. Describe how the rate and apparent motion change around them.</li>
            <li>Write an observation from the table and a separate explanation using the changing Earth-to-Mars sightline.</li>
          </ol>
          <p>What could tilt, elliptical orbits, or rough outdoor sketches change? What evidence would you need to connect this model to a real observation?</p>
          <div className="astral-writing" aria-hidden="true" />
        </section>
      </div>
    </AdventureResource>
  );
}
