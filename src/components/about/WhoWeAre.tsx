import { whoWeAreIntro, whoWeArePoints } from "../../data/about";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./WhoWeAre.css";

/** Who RCG Group is today: an intro line and four short points in a bordered grid. */
export default function WhoWeAre() {
  return (
    <section className="who-we-are section-pad" aria-label="Who we are">
      <Container>
        <SectionHeading
          className="who-we-are__intro"
          eyebrow="Who we are"
          title="Mind &"
          accent="machine."
        >
          {whoWeAreIntro}
        </SectionHeading>

        <div className="who-we-are__grid">
          {whoWeArePoints.map((paragraphs, index) => (
            <div className="who-we-are__point" key={index}>
              <span className="who-we-are__index">{String(index + 1).padStart(2, "0")}</span>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
