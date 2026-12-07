import { foundationProgrammes } from "../../data/foundationForChildren";
import Container from "../ui/Container";
import FeatureGrid from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Programmes.css";

/** "What the foundation runs": mentorship, education, scholarships and more. */
export default function Programmes() {
  return (
    <section className="foundation-programmes section-pad" aria-label="Our programmes">
      <Container>
        <SectionHeading
          className="foundation-programmes__intro"
          eyebrow="What we do"
          title="Programmes"
          accent="for children."
        >
          Five programmes that give young people the guidance, training and support they need to
          follow their dreams - on and off the field.
        </SectionHeading>

        <FeatureGrid features={foundationProgrammes} />
      </Container>
    </section>
  );
}
