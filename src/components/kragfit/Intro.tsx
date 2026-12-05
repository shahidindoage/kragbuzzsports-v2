import { kragfitIntro, kragfitLogo, kragfitOffers, kragfitOutro } from "../../data/kragfit";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About Kragfit": what it offers, next to the logo. */
export default function Intro() {
  return (
    <section className="kragfit-intro section-pad" aria-labelledby="kragfit-intro-title">
      <Container>
        <MediaText image={kragfitLogo} alt="Kragfit logo" frame="logo" reverse>
          <Eyebrow>Fitness, end to end</Eyebrow>
          <h2 className="section-title" id="kragfit-intro-title">
            About
            <br />
            <span>Kragfit.</span>
          </h2>
          <div className="rich-text kragfit-intro__text">
            <p>{kragfitIntro}</p>
          </div>
          <ul className="chip-list kragfit-intro__offers">
            {kragfitOffers.map((offer) => (
              <li key={offer}>{offer}</li>
            ))}
          </ul>
          <div className="rich-text">
            <p>{kragfitOutro}</p>
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
