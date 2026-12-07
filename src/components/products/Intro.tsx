import { productsChecklist, productsIntro, productsStory } from "../../data/products";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "KragBuzz apparels and accessories": who the range is for, next to a workshop photo. */
export default function Intro() {
  return (
    <section className="products-intro section-pad" aria-labelledby="products-intro-title">
      <Container>
        <MediaText image={productsStory} alt="KragBuzz Sports apparel in production">
          <Eyebrow>KragBuzz Sports</Eyebrow>
          <h2 className="section-title" id="products-intro-title">
            Apparels
            <br />
            <span>& accessories.</span>
          </h2>
          <div className="rich-text products-intro__text">
            {productsIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>

        <div className="products-intro__columns">
          <div>
            <h3 className="products-intro__subtitle">What you can ask for</h3>
            <ul className="dash-list">
              {productsChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="products-intro__subtitle">Who we supply</h3>
            <p className="products-intro__note">
              Schools, teams, clubs, leagues and corporates - with kit that has travelled across the
              UK, Europe, Australia, USA and India.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
