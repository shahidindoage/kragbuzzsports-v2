import { Link } from "react-router-dom";
import { aboutBrands } from "../../data/about";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./BrandStrip.css";

/** Logo wall of the group's brands; every logo leads to the What we do page. */
export default function BrandStrip() {
  return (
    <section className="brand-strip section-pad" aria-label="Our brands">
      <Container>
        <SectionHeading
          className="brand-strip__intro"
          eyebrow="The brand family"
          title="Our"
          accent="brands."
        >
          Thirteen names across sportswear, caps, fitness, media and more - each one covered on the
          What we do page.
        </SectionHeading>

        <ul className="brand-strip__grid">
          {aboutBrands.map((brand) => (
            <li key={brand.name}>
              <Link className="brand-tile" to="/what-we-do">
                <img src={brand.logo} alt="" loading="lazy" decoding="async" />
                <span>{brand.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
