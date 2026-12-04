import { AdventureResource } from "@/components/adventure/resource";
import { adventurePath } from "@/content/adventures";
import { missingSeeds } from "@/content/adventures/missing-seeds";
import { missingSeedsMetadata } from "../adventure-metadata";

const title = "Family Learning Guide";
const path = adventurePath(missingSeeds);
export const metadata = missingSeedsMetadata(title, "A grown-up companion to the Fernling adventure with early maths, bean and wildlife science, discussion prompts and activities.", "family-guide");

export default function SeedFamilyGuide() {
  return (
    <AdventureResource title={title} printLabel="Print the family guide" adventure={missingSeeds}>
      <div className="fernling-resource">
        <p>Fernwyn and a little explorer follow clues through the Enchanted Gardens. Seven short investigations build confidence with counting, comparing, shapes, patterns and how a bean begins to grow.</p>
        <p>Suggested ages 4–6. Everyone is welcome. Allow about 10–15 minutes for the adventure, an estimate still to be checked with families.</p>
        <section>
          <h2>What children can practice</h2>
          <ul>{missingSeeds.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
        </section>
        <section>
          <h2>Learn together</h2>
          <p>Read aloud if helpful. Let your child point, answer out loud, or try a hint. Take breaks and revisit a discovery at their own pace. Count by touching each seed once and repeat the last number as the total. Name the unit of a pattern, such as “acorn, leaf,” then try the same pattern with claps and taps.</p>
          <ul>
            <li>How could we help ourselves count each seed once?</li>
            <li>How do you know that a triangle still has three sides when it turns?</li>
            <li>Why might an animal hide food? Where could an acorn go if it is left behind?</li>
            <li>What change could we see first in a growing bean? What would be a good drawing if nothing is visible yet?</li>
          </ul>
        </section>
        <section>
          <h2>Story clues and real science</h2>
          <p>Fernwyn and the illustrated footprints belong to the story. Use the diagrams for bean growth and the exact pictures for math. In nature, some squirrels store acorns for food. Unrecovered seeds may grow under suitable conditions. Seed dispersal means seeds move to new places.</p>
          <p>Most seeds need moisture, oxygen and a suitable temperature to germinate. A bean seed can germinate below the surface of potting mix. Green seedlings generally need suitable light to grow well. Keep the pot damp with room for water to drain.</p>
          <p>Observe wildlife at a distance with a grown-up. Never approach, feed, touch or disturb wild animals, nests or caches. A drawing of what you can see from a safe spot is a good nature record.</p>
        </section>
        <section>
          <h2>Extend the adventure</h2>
          <ul>
            <li><a href={path + "/activity-book"}>Little Explorer’s Activity Book</a> for six activities and a grown-up answer key.</li>
            <li><a href={path + "/experiment"}>My Little Seed Experiment</a> for a simple bean-growing activity and a seven-day drawing sheet.</li>
          </ul>
        </section>
        <section className="fernling-sources">
          <h2>Sources for grown-ups</h2>
          <ul>
            <li><a href="https://ies.ed.gov/use-work/resource-library/resource/other-resource/teaching-math-young-children-families-and-caregivers">Institute of Education Sciences family math guide</a></li>
            <li><a href="https://www.aces.edu/blog/topics/forestry-wildlife/gray-squirrel-management/">Alabama Cooperative Extension on squirrel caching</a></li>
            <li><a href="https://content.ces.ncsu.edu/seed-and-seed-quality">NC State Extension on germination</a> and <a href="https://extension.usu.edu/yardandgarden/research/beans-in-the-garden">Utah State University Extension on beans</a></li>
            <li><a href="https://www.nps.gov/subjects/watchingwildlife/7ways.htm">National Park Service on observing wildlife safely</a></li>
          </ul>
        </section>
      </div>
    </AdventureResource>
  );
}
