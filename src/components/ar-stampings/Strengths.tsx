import { arStrengths } from "../../data/arStampings";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TextColumns from "../ui/TextColumns";
import "./Strengths.css";

/** The team and the packing facility, under the line about mind and machine. */
export default function Strengths() {
  return (
    <section className="ar-strengths section-pad" aria-label="Team and packing facility">
      <Container>
        <SectionHeading
          className="ar-strengths__intro"
          eyebrow="Our approach"
          title="Expanding our vision"
          accent="with mind and machine."
        />

        <TextColumns
          columns={arStrengths.map((strength) => (
            <div key={strength.title}>
              <h3 className="text-columns__title">{strength.title}</h3>
              <div className="rich-text">
                <p>{strength.text}</p>
              </div>
            </div>
          ))}
        />
      </Container>
    </section>
  );
}
