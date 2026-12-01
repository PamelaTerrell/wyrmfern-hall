import { publicPageMetadata } from "@/app/seo";
import Link from "next/link";
import { AdventureResource } from "@/components/adventure/resource";
import { adventurePath } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";

export const metadata = publicPageMetadata(
  `${adventurePath(sleepingGarden)}/family-guide`,
  "Family learning guide | Wyrmfern Hall",
  "Learning objectives, vocabulary, discussion prompts, and guidance for The Mystery of the Sleeping Garden.",
  sleepingGarden.cover,
);

const concepts = [
  ["Reading comprehension", "Retell a chapter, locate a clue in the letter or journal, and explain what that clue tells you."],
  ["Plant structures and needs", "Connect roots, stems, and leaves to their jobs. Discuss how light, water, air, and mineral nutrients help plants."],
  ["Photosynthesis", "Explain that light supplies energy for leaves to make sugars from water and carbon dioxide. Oxygen is released."],
  ["Measurement and addition", "Use milliliters as a common unit and explain why 100 mL plus 50 mL is 150 mL."],
  ["Observation and evidence", "Separate what you saw from what you think caused it. Compare clues before recommending a plan."],
  ["Water-powered machinery", "Explain how moving water can turn a wheel to do work, such as turning millstones that grind grain."],
  ["Written communication", "Record what you saw or measured. Use a short written or spoken explanation to connect a recommendation to evidence."],
] as const;

export default function FamilyGuidePage() {
  const vocabulary = sleepingGarden.chapters.flatMap((chapter) => chapter.vocabulary ?? []);
  const path = adventurePath(sleepingGarden);

  return (
    <AdventureResource title="Family learning guide" printLabel="Print family guide">
      <p>Suggested ages {sleepingGarden.ages.join("–")}. Allow about {sleepingGarden.minutes.join("–")} minutes at the learner’s pace, with extra time for discussion or read-aloud support. This estimate has yet to be tested with learners.</p>

      <section>
        <h2>Learning objectives</h2>
        <ul>{sleepingGarden.objectives.map((goal) => <li key={goal}>{goal}</li>)}</ul>
      </section>
      <section>
        <h2>What learners practice</h2>
        <dl>{concepts.map(([concept, example]) => <div key={concept}><dt>{concept}</dt><dd>{example}</dd></div>)}</dl>
      </section>
      <section>
        <h2>Scientific vocabulary</h2>
        <dl>
          <div><dt>Observation</dt><dd>Something you notice with your senses or a measuring tool.</dd></div>
          <div><dt>Prediction</dt><dd>What you think might happen based on what you know.</dd></div>
          {vocabulary.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}
        </dl>
      </section>
      <section>
        <h2>Questions to discuss</h2>
        <ul>
          <li>What did you see in the first garden scene? Which ideas were possible explanations?</li>
          <li>How did the stuck shutter and blocked channel affect different plants?</li>
          <li>What could you observe over the next week to see whether the changes helped?</li>
          <li>How could you use what you learned to explain your plan to someone else?</li>
        </ul>
      </section>
      <section>
        <h2>Explore together</h2>
        <p>Offer to read the letter and the longer scientific words aloud. Pause for the learner’s own ideas and ask which clue supports them. Let the learner choose when to ask for a hint. A drawing, spoken explanation, or a few written words can all record a discovery.</p>
        <p>The dragon and academy are fictional. Plant structures, photosynthesis, moisture, and the way moving water turns a wheel are real science and engineering. Use the diagrams and observations to explain those concepts. Treat the illustrated garden as a story setting.</p>
        <p>Extend the adventure by comparing leaf shapes, drawing how water reaches a plant, or keeping a garden observation log. Use these activity pages if you would like to continue.</p>
        <ul className="adventure-hide-print">
          <li><Link href={`${path}/journal`} prefetch={false}>Printable investigation journal</Link></li>
          <li><Link href={`${path}/experiment`} prefetch={false}>The Young Botanist’s Light Investigation</Link></li>
        </ul>
      </section>
    </AdventureResource>
  );
}
