import { kragcapsIntro, kragcapsLogo } from "../../data/kragcaps";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About KragCaps": what the headwear venture does, next to its logo. */
export default function Intro() {
  return (
    <section className="kragcaps-intro section-pad" aria-labelledby="kragcaps-intro-title">
      <Container>
        <MediaText image={kragcapsLogo} alt="KragCaps logo" frame="logo" reverse>
          <Eyebrow>Caps & hats</Eyebrow>
          <h2 className="section-title" id="kragcaps-intro-title">
            About
            <br />
            <span>KragCaps.</span>
          </h2>
          <div className="rich-text kragcaps-intro__text">
            {kragcapsIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
