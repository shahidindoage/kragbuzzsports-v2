import { tipTopEdge, tipTopWhyIntro } from "../../data/tipTop";
import Container from "../ui/Container";
import FeatureGrid from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./WhyUs.css";

/** "Why Choose Us?": the three aspects that give Tip Top its edge. */
export default function WhyUs() {
  return (
    <section className="tip-top-why section-pad" aria-label="Why choose us">
      <Container>
        <SectionHeading
          className="tip-top-why__intro"
          eyebrow="Why Tip Top"
          title="Why"
          accent="choose us?"
        >
          {tipTopWhyIntro}
        </SectionHeading>

        <FeatureGrid features={tipTopEdge} />
      </Container>
    </section>
  );
}
