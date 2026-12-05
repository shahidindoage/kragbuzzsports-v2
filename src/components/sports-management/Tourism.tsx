import tourismImage from "../../assets/sports-management/tourism.jpg";
import { tourismIntro, tourismSports } from "../../data/sportsManagement";
import Container from "../ui/Container";
import MediaText from "../ui/MediaText";
import SectionHeading from "../ui/SectionHeading";
import "./Tourism.css";

/** "About Sports Tourism": training and exposure trips abroad, and the sports covered. */
export default function Tourism() {
  return (
    <section className="management-tourism section-pad" aria-label="About Sports Tourism">
      <Container>
        <SectionHeading
          className="management-tourism__intro"
          eyebrow="Train and tour abroad"
          title="Sports"
          accent="tourism."
        />
        <MediaText image={tourismImage} alt="A youth tennis team posing with its medals" frame="landscape">
          <div className="rich-text">
            {tourismIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="chip-list management-tourism__sports">
            {tourismSports.map((sport) => (
              <li key={sport}>{sport}</li>
            ))}
          </ul>
        </MediaText>
      </Container>
    </section>
  );
}
