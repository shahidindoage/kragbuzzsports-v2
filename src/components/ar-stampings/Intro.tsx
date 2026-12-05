import { arIntro, arLogo, arStats } from "../../data/arStampings";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About A.R. Stampings": the story, next to the logo, with its figures in a ruled row below. */
export default function Intro() {
  return (
    <section className="ar-intro section-pad" aria-labelledby="ar-intro-title">
      <Container>
        <MediaText image={arLogo} alt="A.R. Stampings logo" frame="logo" reverse>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="section-title" id="ar-intro-title">
            About
            <br />
            <span>A.R. Stampings.</span>
          </h2>
          <div className="rich-text ar-intro__text">
            <p>{arIntro}</p>
          </div>
        </MediaText>

        <dl className="ar-stats">
          {arStats.map((stat) => (
            <div className="ar-stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
