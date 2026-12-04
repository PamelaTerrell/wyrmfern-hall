import { AdventureResource } from "@/components/adventure/resource";
import { LearningIcon, LearningSequence, SeedGroup } from "@/components/adventure/learning-figures";
import { missingSeeds } from "@/content/adventures/missing-seeds";
import { missingSeedsMetadata } from "../adventure-metadata";

const title = "Little Explorer’s Activity Book";
export const metadata = missingSeedsMetadata(title, "Six printable Fernling activities for counting, comparing, shapes, patterns and bean growth, with a grown-up answer key.", "activity-book");

export default function ActivityBook() {
  return (
    <AdventureResource title={title} printLabel="Print the activity book" adventure={missingSeeds}>
      <div className="fernling-resource">
        <p>Point, draw or say your answers. A grown-up can read with you. All six activities also work on screen when you point to the pictures or describe what you would draw.</p>
        <section>
          <h2>Count ten seeds</h2>
          <p>Touch each seed once. Say the numbers from one to ten. How many seeds are here?</p>
          <SeedGroup count={10} label="Seeds to count" />
          <p>1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10</p>
          <span className="fernling-answer-line" aria-hidden="true" />
        </section>
        <section>
          <h2>Which group has more?</h2>
          <p>Count each group. Point to the one with more seeds.</p>
          <div className="learning-trays">
            <div><strong>Group A</strong><SeedGroup count={4} label="Group A seeds" /></div>
            <div><strong>Group B</strong><SeedGroup count={7} label="Group B seeds" /></div>
          </div>
        </section>
        <section className="fernling-print-page">
          <h2>Match the shapes</h2>
          <p>Match each shape in the first row to the same shape in the second row. Point to both or draw a line.</p>
          <LearningSequence figures={["circle", "triangle", "square"]} label="First row" />
          <LearningSequence figures={["square", "circle", "triangle"]} label="Second row" />
          <p>Which shape has three corners?</p>
        </section>
        <section>
          <h2>Finish the pattern</h2>
          <p>Say each picture in order. What belongs in the empty space?</p>
          <LearningSequence figures={["acorn", "leaf", "acorn", "leaf", "acorn"]} blank label="Acorn and leaf pattern" />
        </section>
        <section className="fernling-print-page">
          <h2>Put the bean pictures in order</h2>
          <p>Point to the picture that comes first. Which one comes next? Which one is last?</p>
          <LearningSequence figures={["seedling", "bean", "root"]} label="Bean pictures to put in order" />
        </section>
        <section className="fernling-coloring">
          <h2>Color a seedling</h2>
          <p>Color the leaves, stem and roots. If you are using the screen, point to each part or draw your own seedling on paper.</p>
          <div role="img" aria-label="Outline of a bean seedling with leaves, stem and roots below the soil"><LearningIcon figure="seedling" /></div>
        </section>
        <section>
          <h2>Answer key for grown-ups</h2>
          <ol>
            <li>Ten seeds. The last number tells how many.</li>
            <li>Group B has seven. Group A has four.</li>
            <li>Circle to circle, triangle to triangle, square to square. The triangle has three corners.</li>
            <li>Leaf. The acorn–leaf pair repeats.</li>
            <li>Bean seed, bean with its first root, young seedling with leaves.</li>
            <li>Any colors are welcome.</li>
          </ol>
        </section>
      </div>
    </AdventureResource>
  );
}
