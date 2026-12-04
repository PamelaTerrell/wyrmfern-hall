import type { Artwork } from "@/content/schools";
import type { Adventure } from "./types";

function scene(stem: string, alt: string, width = 1536, height = 1024): Artwork {
  return { src: "/images/fernling-" + stem + ".png" as Artwork["src"], alt, width, height };
}

export const missingSeeds: Adventure = {
  id: "fernling-missing-seeds",
  slug: "the-secret-of-the-missing-seeds",
  school: "fernling",
  guardianId: "fernwyn",
  title: "The Secret of the Missing Seeds",
  description: "Something curious has happened in the Enchanted Gardens. Fernwyn’s precious seeds have disappeared! Follow tiny footprints, solve delightful puzzles and discover the wonderful secrets of growing things.",
  ages: [4, 6],
  minutes: [10, 15],
  subject: "Early mathematics and natural science",
  supportingSubjects: ["Early literacy", "Visual observation", "Pattern recognition", "Classification", "Logical reasoning", "Sequencing", "Kindness toward living things"],
  access: "Free",
  objectives: [
    "Count each item once and use the final number as the total.",
    "Compare groups and recognize a triangle by its sides.",
    "Continue a repeating pattern in the same order.",
    "Explain why some squirrels hide acorns and order three stages of bean growth.",
  ],
  presentation: {
    schoolLabel: "Fernling School",
    number: "002",
    location: "The Enchanted Gardens",
    letterFrom: "From Fernwyn, Keeper of Little Wonders",
    beginLabel: "Begin the investigation",
  },
  cover: scene("missing-seeds", "Fernwyn watches over a storybook garden beneath the title The Secret of the Missing Seeds"),
  introduction: {
    title: "An Invitation for a Little Explorer",
    artwork: scene("fernwyn-invitation", "An ornate parchment invitation tied with an emerald ribbon and a golden botanical seal"),
    narrative: [],
    salutation: "Dear Little Explorer,",
    letter: [
      "Something very curious has happened in our gardens. Some of my precious seeds have disappeared!",
      "I have found tiny footprints and a few mysterious clues, but I need your clever eyes to help me solve the mystery.",
      "Bring your curiosity and your wonderful imagination. Our adventure awaits!",
    ],
    closing: "With wonder,",
    signature: "Fernwyn",
    motto: "Keeper of Little Wonders",
  },
  chapters: [
    {
      id: "seed-house",
      title: "The Curious Seed House",
      artwork: scene("curious-seed-house", "Fernwyn opens a wooden seed chest in a fern-filled apothecary with a doorway to the garden"),
      narrative: [
        "Fernwyn opens her beautiful seed chest.",
        "Some of the little compartments are empty!",
        "A few seeds remain, and tiny footprints lead toward the garden.",
        "“Let’s count the seeds that are still here,” says Fernwyn.",
      ],
      investigations: [
        {
          id: "count-seeds", title: "Count the Seeds", question: "How many seeds can you count?",
          activity: { kind: "count", count: 6 },
          choices: ["4", "6", "8"], correct: 1,
          feedback: ["There are some more to count. Try touching each seed once.", "", "Try counting again. Stop when each seed has been counted once."],
          hints: ["Count each seed one at a time.", "There are five seeds and one more."],
          explanation: "Six seeds! Counting each seed once helps us find how many there are.",
        },
        {
          id: "compare-seeds", title: "Which Has More?", question: "Which tray has more seeds?",
          activity: { kind: "compare", trays: [3, 5] },
          choices: ["Tray A", "Tray B", "They have the same number."], correct: 1,
          feedback: ["Count Tray B, too. Which number is bigger?", "", "Try counting each tray. Do you say the same last number?"],
          hints: ["Count the seeds in each tray.", "Five is more than three."],
          explanation: "Five seeds are more than three seeds. Comparing numbers helps us understand how much we have.",
        },
      ],
    },
    {
      id: "tiny-footprints",
      title: "The Trail of Tiny Footprints",
      artwork: scene("trail-of-tiny-footprints", "Fernwyn studies tiny tracks on a woodland path near leaves, stones and an arched bridge"),
      narrative: ["Tiny footprints lead Fernwyn along a woodland path.", "Beside the path are curious stones and leaves.", "“Look closely, Little Explorer. There are clues everywhere!”"],
      investigations: [
        {
          id: "find-triangle", title: "Find the Triangle", question: "Which shape has three sides?",
          choices: ["Circle", "Triangle", "Square"], figures: ["circle", "triangle", "square"], correct: 1,
          feedback: ["A circle curves all the way around. Look for a shape with straight sides.", "", "A square has four sides. Which shape has one fewer?"],
          hints: ["Look for the shape with straight sides.", "Count its sides: one, two, three."],
          explanation: "A triangle has three sides and three corners.",
        },
        {
          id: "finish-pattern", title: "Finish the Pattern", question: "What comes next?",
          activity: { kind: "pattern", figures: ["acorn", "leaf", "acorn", "leaf", "acorn"] },
          choices: ["Acorn", "Leaf", "Flower"], figures: ["acorn", "leaf", "flower"], correct: 1,
          feedback: ["Look for the picture after the first acorn.", "", "The flower is new. Look for a picture that already repeats."],
          hints: ["Look at the first two pictures.", "An acorn is followed by a leaf."],
          explanation: "Acorn, leaf, acorn, leaf. A repeating pattern follows the same order again and again.",
        },
      ],
    },
    {
      id: "hidden-hollow",
      title: "The Hollow of Hidden Treasures",
      artwork: scene("hollow-of-hidden-treasures", "Fernwyn sees squirrels and a mouse among seeds and acorns at the roots of an ancient oak"),
      narrative: [
        "Beneath the roots of an ancient oak, Fernwyn discovers something wonderful.",
        "Squirrels are gathering seeds and acorns.",
        "A little mouse carries a seed toward its hiding place.",
        "“Our woodland friends have been collecting food,” Fernwyn explains.",
      ],
      investigations: [
        {
          id: "woodland-mystery", title: "The Woodland Mystery", question: "Why do some squirrels hide acorns?",
          choices: ["To save food for later.", "To make the acorns sing.", "To turn them into stones."],
          figures: ["food", "song", "stones"], correct: 0,
          feedback: ["", "Acorns stay quiet. How might an acorn help a hungry squirrel?", "A hidden acorn stays an acorn. What might a squirrel do with it later?"],
          hints: ["Animals need food, just as we do.", "Some squirrels store food to eat another day."],
          explanation: "Some squirrels bury acorns to eat later. An acorn they leave behind may grow if conditions are right.",
          expanded: "Moving seeds to new places is called seed dispersal. Gathering food is normal for squirrels. Watch wild animals with a grown-up from a distance. Leave animals and their hiding places undisturbed, and never approach, feed or touch them. The footprints in this story are fictional clues.",
        },
      ],
    },
    {
      id: "little-growing-room",
      title: "The Little Growing Room",
      artwork: scene("little-growing-room", "Fernwyn tends pots and seedlings beside a botanical notebook in a glass greenhouse"),
      narrative: [
        "Fernwyn takes a few of her remaining seeds to the Little Growing Room.",
        "She prepares a pot of soil and gently plants a seed.",
        "“Now let us discover how a little seed begins to grow.”",
      ],
      investigations: [
        {
          id: "help-seed-grow", title: "Help a Seed Grow", question: "What can help this seed begin to grow?",
          choices: ["A little water.", "A pile of stones covering the pot.", "A spoonful of glitter."],
          figures: ["water", "stones", "glitter"], correct: 0,
          feedback: ["", "Stones can cover a pot, but they cannot moisten the seed.", "Glitter sparkles, but it does not give a seed moisture."],
          hints: ["Think about what Fernwyn uses her watering can for.", "Seeds need moisture to begin growing."],
          explanation: "A little water helps this bean seed begin to grow. The pot should be damp and have room to drain.",
          expanded: "Most seeds need moisture, oxygen and a suitable temperature to germinate. Soggy soil can limit oxygen. Light needs at germination vary, and a bean can germinate beneath potting mix. Young green plants generally need suitable light to grow well.",
        },
        {
          id: "bean-sequence", title: "What Happens First?", question: "Which comes first?",
          choices: ["A bean with its first root.", "A young seedling with leaves.", "A bean seed."],
          figures: ["root", "seedling", "bean"], correct: 2,
          activity: { kind: "sequence", figures: ["bean", "root", "seedling"] },
          feedback: ["The first root is already growing. Look for the bean before its root appears.", "Leaves appear later. What does a bean plant start as?", ""],
          hints: ["A plant begins before its leaves appear.", "Look for the seed that has not started growing yet."],
          explanation: "First comes the seed. A root begins to grow, and later a young shoot and leaves appear. Plants need time to grow.",
        },
      ],
    },
  ],
  completion: {
    title: "The Garden of New Beginnings",
    artwork: scene("garden-of-new-beginnings", "Fernwyn looks across the Enchanted Gardens from a stone terrace", 1672, 941),
    narrative: [
      "Days pass in the Enchanted Gardens. Some seeds begin to sprout. Fernwyn looks across the beautiful gardens and smiles.",
      "You have discovered something wonderful, Little Explorer.",
      "Those missing seeds were not lost after all. Some were carried away by our woodland friends, and some may grow into beautiful new plants.",
      "You have counted, followed clues, solved patterns and discovered the wonders of nature.",
      "Every great discovery begins with a little wonder.",
      "It is my pleasure to honor you as a Keeper of the Seeds.",
    ],
  },
  achievement: {
    title: "Keeper of the Seeds",
    artwork: scene("keeper-of-the-seeds-certificate", "Emerald and gold Fernling certificate with Fernwyn, an ancient oak and a golden seedling seal"),
    school: "Wyrmfern Hall — Fernling School",
    text: ["You followed the clues and made seven discoveries with Fernwyn.", "This certificate is a fictional academy achievement."],
    transcript: "WYRMFERN HALL. Fernling School. CERTIFICATE OF DISCOVERY. Keeper of the Seeds. Proudly presented to {name}. For completing The Secret of the Missing Seeds. In recognition of curiosity, careful observation, kindness toward nature and the wonderful spirit of discovery. Fernwyn. Keeper of Little Wonders. Wonder begins here.",
    nameLine: { left: 31, width: 37, bottom: 52.65, scale: 3 },
  },
  resources: [
    { slug: "activity-book", label: "Little Explorer’s Activity Book" },
    { slug: "experiment", label: "My Little Seed Experiment" },
    { slug: "family-guide", label: "Family Learning Guide" },
  ],
};
