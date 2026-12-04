import { PendulumLab } from "@/components/adventure/clockwork-labs";
import { AdventureResource } from "@/components/adventure/resource";
import { ancientClock } from "@/content/adventures/ancient-clock";
import { pendulumPeriod } from "@/content/adventures/clockwork-math";
import { ancientClockMetadata } from "../adventure-metadata";

const title = "The Pendulum Experiment";
export const metadata = ancientClockMetadata(title, "An adult-supervised pendulum investigation with a printable data table, repeated trials and theoretical comparison values.", "/experiment");
const lengths = [25, 50, 100];

export default function PendulumExperiment() {
  return (
    <AdventureResource title={title} printLabel="Print the experiment and observation sheet" adventure={ancientClock}>
      <div className="clockwork-resource">
        <p>Investigate how changing a pendulum’s length affects the time for one complete back-and-forth swing.</p>
        <section>
          <h2>Plan a safe setup with an adult</h2>
          <p>Gather string, a small lightweight nonbreakable bob, a ruler or measuring tape, a stopwatch and the recording sheet. An adult must prepare the stable support, secure the bob and supervise throughout.</p>
          <ul>
            <li>Use a low, stable setup with a clear swing area. Keep faces and necks away from the string and keep small parts away from younger children and pets.</li>
            <li>Avoid heavy weights, sharp objects and fragile materials. Keep feet on the floor and equipment below head height. Avoid climbing furniture or suspending equipment overhead.</li>
            <li>Leave actual clocks and powered machinery assembled. Use the <a className="adventure-hide-print" href="#virtual-pendulum">virtual laboratory below</a><span className="clockwork-print-only">virtual laboratory on the online experiment page</span> if a safe setup is unavailable.</li>
          </ul>
        </section>
        <section>
          <h2>Compare lengths</h2>
          <ol>
            <li>Try 25 cm, 50 cm and 100 cm measured from the pivot to the center of the bob. Choose shorter lengths if needed for a safe setup. Predict which has the longest period.</li>
            <li>Keep the same bob, approximately the same small release angle and the same timing method. Release gently without pushing.</li>
            <li>Time ten complete oscillations from a starting swing position back to that same position after ten cycles. Repeat three times per length.</li>
            <li>Add the three times for ten oscillations and divide by three. Then divide that average by ten to estimate the average period.</li>
          </ol>
        </section>
        <section className="clockwork-print-start">
          <h2>Observation sheet</h2>
          <div className="clockwork-table-scroll" role="region" aria-label="Observation table" tabIndex={0}>
            <table className="clockwork-worksheet">
              <caption>Record your own times in seconds</caption>
              <thead><tr>{["Length (cm)", "Prediction", "Trial 1 (s)", "Trial 2 (s)", "Trial 3 (s)", "Mean time for 10 (s)", "Average period (s)", "Observations"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
              <tbody>{[1, 2, 3].map(row => <tr key={row}>{Array.from({ length: 8 }, (_, column) => <td key={column} />)}</tr>)}</tbody>
            </table>
          </div>
          <p><strong>Theoretical predictions:</strong> {lengths.map(length => `${length} cm: ${pendulumPeriod(length).toFixed(2)} seconds`).join(" · ")}. These values come from an ideal model. Enter your own observations above.</p>
          <h3>Discuss the evidence</h3>
          <ul>
            <li>Which pendulum had the longest period, and did that support your prediction?</li>
            <li>Why time ten oscillations instead of one? How much can reaction time affect a short timed trial?</li>
            <li>How could you improve the setup or measurement? How might air resistance or change in release angle affect the comparison?</li>
            <li>What happens to the predicted period when length is quadrupled?</li>
          </ul>
          <div className="clockwork-writing" aria-hidden="true" />
        </section>
        <div id="virtual-pendulum" className="adventure-hide-print">
          <PendulumLab />
        </div>
      </div>
    </AdventureResource>
  );
}
