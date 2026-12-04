import { AdventureResource } from "@/components/adventure/resource";
import { missingSeeds } from "@/content/adventures/missing-seeds";
import { missingSeedsMetadata } from "../adventure-metadata";

const title = "My Little Seed Experiment";
export const metadata = missingSeedsMetadata(title, "A seven-day, grown-up-supervised bean-growing activity and printable observation sheet.", "experiment");

export default function SeedExperiment() {
  return (
    <AdventureResource title={title} printLabel="Print instructions and observation sheet" adventure={missingSeeds}>
      <div className="fernling-resource">
        <p>Plant a bean with a grown-up. Draw what you notice each day for seven days.</p>
        <section>
          <h2>Gather your materials</h2>
          <ul>
            <li>A few untreated bean seeds suitable for planting</li>
            <li>A small pot with drainage holes and a saucer</li>
            <li>Suitable potting soil and water</li>
            <li>A warm, suitable growing spot</li>
            <li>The observation sheet below or a plain sheet of paper</li>
          </ul>
        </section>
        <section>
          <h2>Plant and watch</h2>
          <ol>
            <li>With a grown-up, fill your pot with potting soil. Follow the seed packet for planting depth and spacing.</li>
            <li>Water gently. Keep the soil damp and let extra water drain. Ask a grown-up to help check it each day.</li>
            <li>Keep the pot in a warm spot. When a green shoot appears, give it suitable light.</li>
            <li>Draw what you see each day. A grown-up can help write a few words about your picture.</li>
          </ol>
          <p>A bean may take more than seven days to sprout. Some seeds never grow. “I see no change yet” is an observation. Keep watching if you would like to find out what happens next.</p>
        </section>
        <section>
          <h2>Grow safely</h2>
          <ul>
            <li>Do this activity with a grown-up. Seeds are for planting. Keep small seeds away from younger children and pets.</li>
            <li>Wash hands after handling soil. Keep seeds away from mouths and never taste unknown plants or seeds.</li>
            <li>Ask a grown-up to handle any mold or spoiled materials.</li>
          </ul>
        </section>
        <section className="fernling-print-page">
          <h2>My seven days of watching</h2>
          <p>Draw the seed, soil or plant in each space. Write a few words or ask a grown-up to help. Leave the adult notes blank if you wish.</p>
          <div className="fernling-observations-grid">
            {Array.from({ length: 7 }, (_, day) => (
              <section className="fernling-observation" key={day}>
                <h3>Day {day + 1}</h3>
                <p>My picture</p>
                <div className="fernling-observation-drawing" aria-hidden="true" />
                <p>What I noticed</p><span className="fernling-answer-line" aria-hidden="true" />
                <p>Grown-up notes (optional)</p><span className="fernling-answer-line" aria-hidden="true" />
              </section>
            ))}
          </div>
        </section>
      </div>
    </AdventureResource>
  );
}
