import { foundationIntro, foundationLogo } from "../../data/foundationForChildren";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About the foundation": what it stands for, next to its logo. */
export default function Intro() {
  return (
    <section className="foundation-intro section-pad" aria-labelledby="foundation-intro-title">
      <Container>
        <MediaText image={foundationLogo} alt="Kragbuzz Foundation for Children logo" frame="logo" reverse>
          <Eyebrow>The foundation</Eyebrow>
          <h2 className="section-title" id="foundation-intro-title">
            Sports &
            <br />
            <span>fitness for all.</span>
          </h2>
          <div className="rich-text foundation-intro__text">
            {foundationIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
