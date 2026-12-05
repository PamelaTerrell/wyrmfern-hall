import Link from "next/link";
import { publicPageMetadata } from "@/app/seo";
import { AcademyArtwork } from "@/components/academy/artwork";
import { AcademyFrame } from "@/components/academy/frame";
import { academy, schools, type SchoolId } from "@/content/schools";
import "./about.css";

const title = "About Wyrmfern Hall";
const tagline = "A little wonder. A world of learning.";

export const metadata = {
  ...publicPageMetadata("/about", title, "Meet the founders of Wyrmfern Hall and explore the educational philosophy, four schools, and values behind the academy.", academy.hall),
  robots: { index: false, follow: false },
};

const schoolDescriptions: Record<SchoolId, string> = {
  fernling: "Wonder and discovery through early mathematics, nature and foundational learning.",
  lantern: "Curiosity and exploration through observation, investigation and scientific discovery.",
  wyrmkeeper: "Reasoning and adventure through mathematics, engineering, science and problem-solving.",
  astral: "Knowledge and mastery through advanced scientific exploration, mathematical reasoning and evidence-based investigation.",
};

export default function AboutPage() {
  return (
    <AcademyFrame navigation="great-hall">
      <article className="about-page">
        <header className="about-heading">
          <h1>{title}</h1>
          <p><em>{tagline}</em></p>
        </header>

        <section className="about-introduction" aria-labelledby="about-introduction">
          <div>
            <h2 id="about-introduction">Where Knowledge Becomes an Adventure</h2>
            <p>Wyrmfern Hall was founded on a simple belief: learning should inspire wonder.</p>
            <p>Every child possesses a natural curiosity about the world. We believe that curiosity deserves to be encouraged, nurtured and celebrated through meaningful educational experiences that make discovery an adventure.</p>
            <p>By bringing together imaginative storytelling, mathematics, science, history and critical thinking, Wyrmfern Hall creates an extraordinary environment where young minds can explore, investigate and grow.</p>
            <p>Within our enchanted academy, imagination opens the door, but knowledge lights the way.</p>
          </div>
          <AcademyArtwork artwork={academy.hall} kind="scene" sizes="(max-width: 53rem) 94vw, 35rem" />
        </section>

        <section className="about-section" aria-labelledby="about-founders">
          <h2 id="about-founders">Meet Our Founders</h2>
          <div className="about-founders">
            <section className="about-founder" aria-labelledby="about-melissa">
              <h3 id="about-melissa">Melissa Marr Barnett</h3>
              <p className="about-role"><strong>Founder</strong></p>
              <p>Melissa brings a background in research and data collection, including experience supporting studies involving children and families.</p>
              <p>Her professional experience informs an appreciation for the importance of curiosity, thoughtful observation and the diverse ways in which children learn and experience the world.</p>
              <p>As Founder of Wyrmfern Hall, Melissa helps shape the academy&apos;s vision, educational direction and commitment to creating meaningful experiences for young learners and their families.</p>
            </section>
            <section className="about-founder" aria-labelledby="about-pamela">
              <h3 id="about-pamela">Pamela J. Terrell</h3>
              <p className="about-role"><strong>Co-Founder &amp; Chief Technology Officer</strong></p>
              <p>Pamela is a full-stack product developer with a background in research and data collection, combining analytical thinking with creativity, technology and digital product development.</p>
              <p>As Co-Founder and Chief Technology Officer, she leads the design, development and technical architecture of Wyrmfern Hall, transforming its educational vision into immersive, interactive learning experiences.</p>
              <p>Her work brings together storytelling, original visual design, scientific exploration, accessibility and privacy-conscious technology to create a welcoming digital environment for learners of all ages.</p>
            </section>
          </div>
        </section>

        <section className="about-section" aria-labelledby="about-vision">
          <h2 id="about-vision">Our Shared Vision</h2>
          <p>Our shared professional backgrounds in research have reinforced the importance of asking thoughtful questions, examining evidence and remaining open to new discoveries.</p>
          <p>These principles are at the heart of Wyrmfern Hall.</p>
          <p>We envision an educational environment where children are encouraged to think independently, explore unfamiliar ideas, learn from mistakes and develop confidence in their own ability to discover answers.</p>
          <p>We believe education should cultivate not only knowledge, but also imagination, resilience, kindness and a lifelong love of learning.</p>
        </section>

        <section className="about-section" aria-labelledby="about-philosophy">
          <h2 id="about-philosophy">Our Educational Philosophy</h2>
          <p>At Wyrmfern Hall, we believe:</p>
          <ul>
            <li>Curiosity is the beginning of discovery.</li>
            <li>Every child deserves the opportunity to learn at their own pace.</li>
            <li>Imagination and scientific accuracy can coexist beautifully.</li>
            <li>Mistakes are opportunities to learn.</li>
            <li>Knowledge becomes more meaningful when it is explored and applied.</li>
            <li>Learning should encourage confidence rather than competition.</li>
            <li>Children&apos;s privacy and well-being deserve thoughtful protection.</li>
          </ul>
          <p>Our fictional guardians, enchanted environments and mysterious adventures provide the setting. Real educational principles, scientific reasoning and mathematical understanding provide the foundation.</p>
        </section>

        <section className="about-section" aria-labelledby="about-schools">
          <h2 id="about-schools">Four Schools. A World of Possibilities.</h2>
          <p>Wyrmfern Hall offers four distinct schools designed to support different stages of intellectual development.</p>
          <div className="about-schools">
            {schools.map((school) => (
              <section key={school.id} className="about-school">
                <div className="about-school-crest">
                  <AcademyArtwork artwork={school.crest} kind="crest" sizes="72px" decorative lazy />
                </div>
                <div>
                  <h3><Link href={`/schools/${school.slug}`} prefetch={false}>{school.name}</Link> — Ages {school.ages.join("–")}</h3>
                  <p>{schoolDescriptions[school.id]}</p>
                  <p><em>{school.motto}</em></p>
                </div>
              </section>
            ))}
          </div>
          <p>Our suggested age ranges are flexible. Every explorer is welcome to discover the subjects that inspire their curiosity.</p>
        </section>

        <section className="about-section" aria-labelledby="about-technology">
          <h2 id="about-technology">A Thoughtful Approach to Technology</h2>
          <p>Technology should serve the learner, not distract from the learning.</p>
          <p>Wyrmfern Hall is designed with an emphasis on accessibility, privacy, meaningful interaction and age-appropriate educational experiences.</p>
          <p>Our introductory adventures do not require personal accounts, and our learning environment avoids advertising, competitive rankings and unnecessary collection of children&apos;s personal information.</p>
          <p>We encourage families to explore together, ask questions and extend their discoveries beyond the screen.</p>
        </section>

        <section className="about-section" aria-labelledby="about-future">
          <h2 id="about-future">Looking Toward the Future</h2>
          <p>Wyrmfern Hall is a growing educational initiative with a long-term vision of supporting families, homeschool communities and independent learners.</p>
          <p>As our academy expands, we look forward to introducing new adventures, interactive scientific laboratories, educational resources and opportunities for discovery.</p>
          <p>Our ambition is to create a place that children remember not simply for what they learned, but for how extraordinary learning made them feel.</p>
        </section>

        <section className="about-section" aria-labelledby="about-invitation">
          <h2 id="about-invitation">An Invitation to Discover</h2>
          <p>Whether you are a parent, an educator, a homeschool family or a curious explorer, we welcome you to Wyrmfern Hall.</p>
          <p>There is always another question to ask, another mystery to investigate and another extraordinary discovery waiting to be made.</p>
          <p><strong>Welcome to Wyrmfern Hall.</strong></p>
          <p><em>{tagline}</em></p>
          <Link className="about-entrance" href="/great-hall" prefetch={false}>Explore the Great Hall</Link>
        </section>
      </article>
    </AcademyFrame>
  );
}
