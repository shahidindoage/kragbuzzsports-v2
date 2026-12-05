import { kbServices } from "../../data/kbCommunications";
import Container from "../ui/Container";
import ImageGrid from "../ui/ImageGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Services.css";

/** "Services We Offer": the six things the agency does. */
export default function Services() {
  return (
    <section className="kb-services section-pad" aria-label="Services we offer">
      <Container>
        <SectionHeading
          className="kb-services__intro"
          eyebrow="What we do"
          title="Services"
          accent="we offer."
        />
        <ImageGrid cards={kbServices} ratio="500 / 260" />
      </Container>
    </section>
  );
}
