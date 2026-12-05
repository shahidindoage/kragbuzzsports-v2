import productionLine from "../../assets/about/logo-printing.jpg";
import { aboutStory } from "../../data/about";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Journey.css";

/** Capturing group, so `split` keeps every year in the result. */
const YEAR_PATTERN = /(\d{4})/;

/** Returns the paragraph with every four-digit year emphasised. */
function emphasiseYears(paragraph: string) {
  return paragraph.split(YEAR_PATTERN).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
  );
}

/** How the group grew since 1995, next to a photo from the production line. */
export default function Journey() {
  return (
    <section className="journey section-pad" aria-labelledby="journey-title">
      <Container>
        <MediaText
          image={productionLine}
          alt="KragBuzz logos being printed on the production line"
        >
          <Eyebrow>Our story</Eyebrow>
          <h2 className="section-title" id="journey-title">
            25 years
            <br />
            <span>in the making.</span>
          </h2>
          <div className="journey__text">
            {aboutStory.map((paragraph) => (
              <p key={paragraph}>{emphasiseYears(paragraph)}</p>
            ))}
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
