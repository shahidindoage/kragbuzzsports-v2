import { kragcapsProducts, kragcapsRangeIntro } from "../../data/kragcaps";
import Container from "../ui/Container";
import ImageGrid from "../ui/ImageGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Range.css";

/** "KragCaps": every cap and hat in the range, in rows of three. */
export default function Range() {
  return (
    <section className="kragcaps-range section-pad" aria-label="Caps and hats">
      <Container>
        <SectionHeading
          className="kragcaps-range__intro"
          eyebrow="Our range"
          title="Caps &"
          accent="hats."
        >
          {kragcapsRangeIntro}
        </SectionHeading>

        <ImageGrid cards={kragcapsProducts} ratio="3 / 2" fit="contain" />
      </Container>
    </section>
  );
}
