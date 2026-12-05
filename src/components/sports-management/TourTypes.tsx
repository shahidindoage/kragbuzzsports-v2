import { tourTypes } from "../../data/sportsManagement";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./TourTypes.css";

/** "Tours & Tournaments": the three kinds of tours on offer. */
export default function TourTypes() {
  return (
    <section className="management-tours section-pad" aria-label="Tours and tournaments">
      <Container>
        <SectionHeading
          className="management-tours__intro"
          eyebrow="Travel with Kragbuzz"
          title="Tours &"
          accent="tournaments."
        />

        <ul className="management-tours__grid">
          {tourTypes.map((tour) => (
            <li className="tour-card" key={tour.title}>
              <div className="tour-card__photo">
                <img src={tour.image} alt={tour.alt} loading="lazy" decoding="async" />
              </div>
              <h3>{tour.title}</h3>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
