import { publicPageMetadata } from "@/app/seo";
import { adventurePath } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";
import { AdventureResource } from "@/components/adventure/resource";

export const metadata = publicPageMetadata(
  `${adventurePath(sleepingGarden)}/journal`,
  "Printable investigation journal | Wyrmfern Hall",
  "Five writing prompts and an observation drawing space for the Sleeping Garden adventure.",
  sleepingGarden.cover,
);

const prompts = [
  "What did you notice about the plants in the garden?",
  "Why do plants need light?",
  "What did you discover at the waterworks?",
  "Why are healthy roots important?",
  "How would you help a struggling plant?",
];

export default function JournalPage() {
  return (
    <AdventureResource title="Investigation journal" printLabel="Print investigation journal">
      <p>Write or dictate your answers. Use the drawing space if you would like to sketch a clue.</p>
      <ol className="adventure-writing-prompts">
        {prompts.map((prompt) => (
          <li key={prompt}><h2>{prompt}</h2><div className="adventure-writing-space" aria-hidden="true"><span /><span /><span /></div></li>
        ))}
      </ol>
      <section><h2>Draw an observation (optional)</h2><div className="adventure-drawing-space" aria-hidden="true" /></section>
    </AdventureResource>
  );
}
