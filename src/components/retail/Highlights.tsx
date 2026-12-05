import { retailHighlights } from "../../data/retail";
import Container from "../ui/Container";
import FeatureGrid from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Highlights.css";

/** "Our Highlights": three reasons to shop at Kragbuzz Retail. */
export default function Highlights() {
  return (
    <section className="retail-highlights section-pad" aria-label="Our highlights">
      <Container>
        <SectionHeading
          className="retail-highlights__intro"
          eyebrow="Why shop with us"
          title="Our"
          accent="highlights."
        />
        <FeatureGrid features={retailHighlights} />
      </Container>
    </section>
  );
}
