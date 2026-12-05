import storefront from "../../assets/retail/storefront.jpg";
import { retailDetails, retailIntro, retailQuote } from "../../data/retail";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About Kragbuzz Retail": the storefront photo, the quote, the story and two text columns. */
export default function Intro() {
  return (
    <section className="retail-intro section-pad" aria-labelledby="retail-intro-title">
      <Container>
        <MediaText image={storefront} alt="The Kragbuzz Retail storefront at night" reverse>
          <Eyebrow>Our store</Eyebrow>
          <h2 className="section-title" id="retail-intro-title">
            About
            <br />
            <span>Kragbuzz Retail.</span>
          </h2>
          <blockquote className="retail-intro__quote">{retailQuote}</blockquote>
          <div className="rich-text retail-intro__text">
            {retailIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>

        <div className="retail-details">
          {retailDetails.map((paragraphs, index) => (
            <div className="rich-text" key={index}>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
