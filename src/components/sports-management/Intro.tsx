import introImage from "../../assets/sports-management/intro.jpg";
import { sportsManagementIntro, sportsManagementLead } from "../../data/sportsManagement";
import Container from "../ui/Container";
import MediaText from "../ui/MediaText";
import "./Intro.css";

/** "About Sports Management": what the group takes care of for an athlete. */
export default function Intro() {
  return (
    <section className="management-intro section-pad" aria-label="About Sports Management">
      <Container>
        <MediaText image={introImage} alt="A hiker leaping between rocks" frame="landscape" reverse>
          <p className="management-intro__lead">{sportsManagementLead}</p>
          <div className="rich-text management-intro__text">
            {sportsManagementIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MediaText>
      </Container>
    </section>
  );
}
