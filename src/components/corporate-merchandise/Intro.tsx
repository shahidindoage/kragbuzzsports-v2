import {
  corporateMerchandiseBenefits,
  corporateMerchandiseBenefitsIntro,
  corporateMerchandiseIntro,
  corporateMerchandiseIntroImage,
} from "../../data/corporateMerchandise";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import FeatureGrid from "../ui/FeatureGrid";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "Corporate merchandise": why branding matters, and what it earns the business. */
export default function Intro() {
  return (
    <section className="merch-intro section-pad" aria-labelledby="merch-intro-title">
      <Container>
        <MediaText
          image={corporateMerchandiseIntroImage}
          alt="Branded corporate merchandise laid out for a campaign"
        >
          <Eyebrow>Corporate merchandise</Eyebrow>
          <h2 className="section-title" id="merch-intro-title">
            Your brand,
            <br />
            <span>on everything.</span>
          </h2>
          <div className="rich-text merch-intro__text">
            {corporateMerchandiseIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>

        <div className="merch-intro__benefits">
          <div>
            <Eyebrow>How would you benefit?</Eyebrow>
            <p className="merch-intro__benefits-text">{corporateMerchandiseBenefitsIntro}</p>
          </div>
          <FeatureGrid features={corporateMerchandiseBenefits} />
        </div>
      </Container>
    </section>
  );
}
