import type { ScienceDiagram as Diagram } from "@/content/adventures";

const diagrams = {
  photosynthesis: {
    title: "How leaves make sugars",
    labels: ["Light energy → leaves", "Carbon dioxide → leaves", "Water → roots, then up the stem", "Sugars made in leaves", "Oxygen leaves the plant"],
    explanation: "Light reaches the leaves and provides energy. Carbon dioxide enters the leaves from the air. Roots absorb water, which moves up the stem to the leaves. The leaves use water and carbon dioxide to make sugars, and oxygen is released into the air.",
  },
  moisture: {
    title: "Three soil conditions",
    labels: ["Too dry · little water", "Suitable · moisture and air", "Waterlogged · water fills air spaces"],
    explanation: "Very dry soil may leave a plant with too little water. Suitable soil moisture gives many plants enough water while leaving space for air. Waterlogged soil can leave too little oxygen around roots. The right amount of water depends on the plant and its growing conditions.",
  },
  "plant-structure": {
    title: "From roots to leaves",
    labels: ["Leaves", "Stem", "Soil", "Roots"],
    explanation: "The leaves are above the soil and are where most photosynthesis takes place in many plants. The stem supports the leaves and connects them to the roots. The roots spread through the soil, holding the plant in place and taking up water and mineral nutrients.",
  },
} satisfies Record<Diagram, { title: string; labels: string[]; explanation: string }>;

export function ScienceDiagram({ diagram }: { diagram: Diagram }) {
  const { title, labels, explanation } = diagrams[diagram];
  return (
    <figure className="adventure-diagram">
      <figcaption>{title}</figcaption>
      {diagram === "photosynthesis" ? (
        <div className="adventure-photosynthesis" aria-hidden="true">
          <ul>{labels.slice(0, 3).map((label) => <li key={label}>{label}</li>)}</ul>
          <span className="adventure-diagram-arrow">→</span>
          <ul>{labels.slice(3).map((label) => <li key={label}>{label}</li>)}</ul>
        </div>
      ) : diagram === "moisture" ? (
        <ul className="adventure-moisture" aria-hidden="true">
          {labels.map((label) => <li key={label}><span /><strong>{label}</strong></li>)}
        </ul>
      ) : (
        <div className="adventure-plant" aria-hidden="true">
          <div className="adventure-plant-drawing"><i /><b /><span /></div>
          <ul>{labels.map((label) => <li key={label}>{label}</li>)}</ul>
        </div>
      )}
      <p>{explanation}</p>
    </figure>
  );
}
