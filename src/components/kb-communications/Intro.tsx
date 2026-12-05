import { kbIntro, kbLogo } from "../../data/kbCommunications";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About KB Communications": what the agency does, next to its logo. */
export default function Intro() {
  return (
    <section className="kb-intro section-pad" aria-labelledby="kb-intro-title">
      <Container>
        <MediaText image={kbLogo} alt="KB Communications logo" frame="logo" reverse>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="section-title" id="kb-intro-title">
            About
            <br />
            <span>KB Communications.</span>
          </h2>
          <div className="rich-text kb-intro__text">
            <p>{kbIntro}</p>
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
