import { kragbuzzSportsHighlights } from "../../data/aboutKragbuzzSports";
import Container from "../ui/Container";
import FeatureGrid from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Highlights.css";

/** "Our Highlights": what the brand offers in one call. */
export default function Highlights() {
  return (
    <section className="kbs-highlights section-pad" aria-label="Our highlights">
      <Container>
        <SectionHeading
          className="kbs-highlights__intro"
          eyebrow="Why KragBuzz"
          title="Our"
          accent="highlights."
        >
          A full range of products and services, in-house design and custom manufacturing - all
          under one roof.
        </SectionHeading>

        <FeatureGrid features={kragbuzzSportsHighlights} />
      </Container>
    </section>
  );
}
