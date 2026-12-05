import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import storyImage from "../../assets/story/company-story.jpg";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import "./Story.css";

/** Company story with mission and vision, next to a production photo. */
export default function Story() {
  return (
    <section className="story section-pad" id="story">
      <Container className="story__grid">
        <div className="story__image-wrap">
          <img
            src={storyImage}
            alt="KragBuzz garment being branded during production"
            loading="lazy"
          />
          <span className="story__image-label">Made with purpose</span>
        </div>

        <div className="story__content">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="section-title">
            A thoughtful team.
            <br />
            <span>An ambitious outlook.</span>
          </h2>
          <p className="story__lead">
            We’re a thoughtful team of passionate individuals, thinkers, achievers, doers and
            learners - committed to realising ambitious ideas and redefining excellence as we expand
            our horizons globally.
          </p>

          <div className="mission-grid">
            <div>
              <h3>Our mission</h3>
              <p>
                To build long-term partnerships with our customers and offer quality bespoke
                products with unmatched customer service.
              </p>
            </div>
            <div>
              <h3>Our vision</h3>
              <p>
                To be our customers’ strategic partner, offering products and services with
                excellence in a congenial and sustainable business environment.
              </p>
            </div>
          </div>

          <Link className="editorial-link" to="/about-kragbuzz">
            More about KragBuzz <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
