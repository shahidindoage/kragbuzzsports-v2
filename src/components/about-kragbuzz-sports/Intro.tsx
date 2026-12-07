import {
  kragbuzzSportsIntro,
  kragbuzzSportsIntroSecond,
  kragbuzzSportsIntroThird,
  kragbuzzSportsName,
  kragbuzzSportsStoryImage,
} from "../../data/aboutKragbuzzSports";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About Kragbuzz Sports": what the name means and what the brand does, next to a workshop photo. */
export default function Intro() {
  return (
    <section className="kbs-intro section-pad" aria-labelledby="kbs-intro-title">
      <Container>
        <MediaText
          image={kragbuzzSportsStoryImage}
          alt="KragBuzz Sports custom apparel in production"
        >
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="section-title" id="kbs-intro-title">
            About
            <br />
            <span>KragBuzz Sports.</span>
          </h2>
          <p className="kbs-intro__name">{kragbuzzSportsName}</p>
          <div className="rich-text kbs-intro__text">
            {kragbuzzSportsIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>

        <div className="kbs-intro__columns">
          <div className="rich-text">
            {kragbuzzSportsIntroSecond.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="rich-text">
            <p>{kragbuzzSportsIntroThird}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
