import { tipTopDetails, tipTopIntro, tipTopTexture } from "../../data/tipTop";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import TextColumns from "../ui/TextColumns";
import "./Intro.css";

/** "About Tip Top": the paint photo, the story, then the company and the team in two text columns. */
export default function Intro() {
  return (
    <section className="tip-top-intro section-pad" aria-labelledby="tip-top-intro-title">
      <Container>
        <MediaText
          image={tipTopTexture}
          alt="Thick strokes of brightly coloured paint"
          frame="landscape"
          reverse
        >
          <Eyebrow>Delhi, since 2007</Eyebrow>
          <h2 className="section-title" id="tip-top-intro-title">
            About
            <br />
            <span>Tip Top.</span>
          </h2>
          <div className="rich-text tip-top-intro__text">
            {tipTopIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>

        <TextColumns
          className="tip-top-intro__details"
          columns={tipTopDetails.map((paragraphs) => (
            <div className="rich-text" key={paragraphs[0]}>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        />
      </Container>
    </section>
  );
}
