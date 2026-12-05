import { scaleFigures } from "../../data/home";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Experience.css";

/** "Experience at scale" intro and the row of company figures. */
export default function Experience() {
  return (
    <section className="experience section-pad" id="experience">
      <Container>
        <SectionHeading
          eyebrow="Experience at scale"
          title="Global leader."
          accent="25 years in a row."
        >
          Over the past 25 years, KragBuzz has continued to grow cautiously in mind and machine -
          striving to launch new products and services with the latest technology and the best
          possible platforms.
        </SectionHeading>

        <div className="stat-grid">
          {scaleFigures.map((figure) => (
            <div className="stat" key={figure.label}>
              <strong>{figure.value}</strong>
              <span>{figure.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
