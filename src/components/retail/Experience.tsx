import { retailExperience } from "../../data/retail";
import Container from "../ui/Container";
import MediaText from "../ui/MediaText";
import "./Experience.css";

/** "Easy Shopping Experience" and "Community of Sports Enthusiasts", photo beside text. */
export default function Experience() {
  return (
    <section className="retail-experience section-pad" aria-label="Inside the store">
      <Container>
        {retailExperience.map((item, index) => (
          <MediaText
            image={item.image}
            alt={item.alt}
            frame="landscape"
            reverse={index % 2 === 1}
            className="retail-experience__row"
            key={item.title}
          >
            <h2 className="section-title">
              {item.title}
              <br />
              <span>{item.accent}</span>
            </h2>
            <div className="rich-text retail-experience__text">
              <p>{item.text}</p>
            </div>
          </MediaText>
        ))}
      </Container>
    </section>
  );
}
