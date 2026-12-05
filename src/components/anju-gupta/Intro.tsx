import { anjuArtForms, anjuIntro, anjuLogo } from "../../data/anjuGupta";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "Mrs. Anju Gupta": who she is, next to the studio's logo, with a few of her art forms. */
export default function Intro() {
  return (
    <section className="anju-intro section-pad" aria-labelledby="anju-intro-title">
      <Container>
        <MediaText image={anjuLogo} alt="Anju’s Art & Craft Studio logo" frame="logo" reverse>
          <Eyebrow>The artist</Eyebrow>
          <h2 className="section-title" id="anju-intro-title">
            Mrs. Anju
            <br />
            <span>Gupta.</span>
          </h2>
          <div className="rich-text anju-intro__text">
            {anjuIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="chip-list anju-intro__forms">
            {anjuArtForms.map((form) => (
              <li key={form}>{form}</li>
            ))}
          </ul>
        </MediaText>
      </Container>
    </section>
  );
}
