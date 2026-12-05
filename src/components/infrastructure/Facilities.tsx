import productionFloor from "../../assets/infrastructure/production-floor.jpg";
import { infrastructureIntro } from "../../data/infrastructure";
import Container from "../ui/Container";
import MediaText from "../ui/MediaText";
import "./Facilities.css";

/** "Built to inspire performance": the introduction next to a photo of the production floor. */
export default function Facilities() {
  return (
    <section className="facilities section-pad" aria-labelledby="facilities-title">
      <Container>
        <MediaText
          image={productionFloor}
          alt="Rolls of fabric and work tables inside the KragBuzz production unit"
        >
          <h2 className="section-title" id="facilities-title">
            Built to inspire
            <br />
            <span>performance.</span>
          </h2>
          <div className="facilities__text">
            {infrastructureIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
