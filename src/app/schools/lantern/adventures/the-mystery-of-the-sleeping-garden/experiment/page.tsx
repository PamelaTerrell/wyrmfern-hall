import { publicPageMetadata } from "@/app/seo";
import { adventurePath } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";
import { AdventureResource } from "@/components/adventure/resource";

const title = "The Young Botanist’s Light Investigation";

export const metadata = publicPageMetadata(
  `${adventurePath(sleepingGarden)}/experiment`,
  `${title} | Wyrmfern Hall`,
  "A seven-day comparison of two bean seedlings, with a printable observation table.",
  sleepingGarden.cover,
);

const rows = ["Start", ...Array.from({ length: 7 }, (_, index) => `Day ${index + 1}`)];
const observations = ["Height (cm)", "Leaf color, stem, and other observations"];

export default function ExperimentPage() {
  return (
    <AdventureResource title={title} printLabel="Print experiment and observation table">
      <p>How might two similar bean seedlings grow in different amounts of light?</p>
      <section>
        <h2>What you need</h2>
        <ul>
          <li>Two similar bean seedlings of the same variety and about the same age</li>
          <li>Two identical pots with drainage holes</li>
          <li>Suitable potting soil and water</li>
          <li>A ruler and an observation journal or the table below</li>
        </ul>
      </section>
      <section>
        <h2>How to investigate</h2>
        <ol>
          <li>With an adult, place one seedling in suitable light and the other where it gets less light. Choose safe locations with similar temperatures.</li>
          <li>Keep the pots, soil, and other growing conditions as similar as possible. Check the soil in both pots and water as needed to keep moisture suitable. Note how much water you used if it differs.</li>
          <li>Record starting observations. For seven days, check both plants at about the same time. Measure height in centimeters from the soil surface to the same point at the top of the stem. Note leaf color, how the stems look, and anything else you notice.</li>
          <li>Compare the two plants. Taller growth alone doesn’t show that a plant is healthier. Seedlings receiving insufficient light may grow long, thin, and pale.</li>
        </ol>
        <p>One pair of seedlings over one week gives useful observations about those plants. A wider conclusion would need more plants and repeated investigations.</p>
      </section>
      <section>
        <h2>Care and safety</h2>
        <ul>
          <li>Work with an adult. Avoid unsafe locations and extreme temperatures.</li>
          <li>Do not eat the experimental plants or soil. Wash hands after handling soil.</li>
          <li>End the investigation early if a seedling shows significant distress. Return both plants to suitable growing conditions afterward.</li>
        </ul>
      </section>
      <section className="adventure-observation-sheet" aria-labelledby="observation-title">
        <h2 id="observation-title">Observation table</h2>
        <p>Record the starting measurements and one entry per plant each day.</p>
        {["Seedling A · Suitable light", "Seedling B · Less light"].map((seedling) => (
          <table key={seedling} className="adventure-table">
            <caption>{seedling}</caption>
            <thead><tr><th scope="col">When</th>{observations.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{rows.map((row) => <tr key={row}><th scope="row">{row}</th><td /><td /></tr>)}</tbody>
          </table>
        ))}
      </section>
    </AdventureResource>
  );
}
