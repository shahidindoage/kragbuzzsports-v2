import { Link } from "react-router-dom";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import "./MissionVision.css";

/** Mission and vision, side by side on a dark band. */
export default function MissionVision() {
  return (
    <section className="mission-vision section-pad" id="mission" aria-label="Mission and vision">
      <Container>
        <div className="mission-vision__intro">
          <Eyebrow>What drives us</Eyebrow>
          <h2 className="section-title">
            Mission &
            <br />
            <span>vision.</span>
          </h2>
        </div>

        <div className="mission-vision__grid">
          <div className="mission-vision__column">
            <h3>Mission</h3>
            <p className="mission-vision__lead">
              <em>
                To build a long-term partnership with all our customers and stand by our utter
                commitment to offer quality bespoke products, unmatched customer service, and
                committed turnaround time (TAT) to our clients.
              </em>
            </p>
            <p>
              We, at Kragbuzz, believe that creators cannot be followers. So, actual development and
              novelty in performance gear comes from leaping outside the boundaries of what
              pre-exists. That is why we have come up with ground-breaking ideas and designs –
              bringing innovation to you.
            </p>
            <p>
              Kragbuzz is an attitude shared by every dedicated athlete whose aim is to achieve his
              personal best. Our ideology revolves around stepping outside the limits of our comfort
              zone to consider our personal best as the ever-new starting point for what’s
              infinitely and excitingly possible!
            </p>
          </div>

          <div className="mission-vision__column">
            <h3>Vision</h3>
            <p className="mission-vision__lead">
              <em>
                To be our customer’s strategic partner, offering products and services par
                excellence by upholding congenial and sustainable business environment based on
                human values.
              </em>
            </p>
            <p>
              We focus on persistently pushing beyond all limits known in the development and design
              of performance apparel to make our athletes look good and perform better on and off
              the fields. Our latest endeavor is to bring mass customization to a micro level.{" "}
              <Link to="/">Kragbuzz.com</Link> is now the only place in the world a consumer can
              create his own bespoke sports jersey in real-time rendering by changing colors, adding
              name, number and initials for an MOQ of just 1 piece and receive their customized
              sportswear in under 7 days.
            </p>
            <p>
              Kragbuzz aims to build an ecosystem where all your sporting and fitness needs are
              fulfilled under one roof. We understand the need of yours as a sports person or as a
              fitness enthusiast and with our expertise we want to provide to the maximized services
              as the most optimal investment. Timely deliver and quality service is our motto and
              our vision is to create a fit India where everyone can afford quality fitness
              services.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
