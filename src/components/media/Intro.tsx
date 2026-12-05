import { mediaIntro } from "../../data/media";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Intro.css";

/** "The story so far": the introduction from the original Media page. */
export default function Intro() {
  return (
    <section className="media-intro section-pad" aria-label="About our media coverage">
      <Container>
        <SectionHeading eyebrow="News & media" title="The story" accent="so far.">
          {mediaIntro[0]}
        </SectionHeading>
      </Container>
    </section>
  );
}
