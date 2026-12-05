import { destinations } from "../../data/sportsManagement";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Destinations.css";

/** "Our Major Destinations": a strip of photos from past tours. */
export default function Destinations() {
  return (
    <section className="management-destinations section-pad" aria-label="Our major destinations">
      <Container>
        <SectionHeading
          className="management-destinations__intro"
          eyebrow="Where we travel"
          title="Our major"
          accent="destinations."
        />

        <ul className="management-destinations__grid">
          {destinations.map((src, index) => (
            <li key={src}>
              <img
                src={src}
                alt={`Sports tour destination ${index + 1} of ${destinations.length}`}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
