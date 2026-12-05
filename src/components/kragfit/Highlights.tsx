import { kragfitHighlights } from "../../data/kragfit";
import Container from "../ui/Container";
import FeatureGrid from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Highlights.css";

/** "Our Highlights": the three things Kragfit provides. */
export default function Highlights() {
  return (
    <section className="kragfit-highlights section-pad" aria-label="Our highlights">
      <Container>
        <SectionHeading
          className="kragfit-highlights__intro"
          eyebrow="Why Kragfit"
          title="Our"
          accent="highlights."
        />
        <FeatureGrid features={kragfitHighlights} />
      </Container>
    </section>
  );
}
