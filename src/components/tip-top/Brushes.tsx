import { tipTopCharacteristics, tipTopObjectives } from "../../data/tipTop";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TextColumns from "../ui/TextColumns";
import "./Brushes.css";

/** "About Tip Top Brushes": what sets the brushes apart, and the objectives behind them. */
export default function Brushes() {
  return (
    <section className="tip-top-brushes section-pad" aria-label="About Tip Top brushes">
      <Container>
        <SectionHeading
          className="tip-top-brushes__intro"
          eyebrow="Our brushes, our identity"
          title="About"
          accent="Tip Top Brushes."
        />

        <TextColumns
          columns={[
            {
              title: "The key characteristics",
              items: tipTopCharacteristics,
            },
            {
              title: "Key objectives while making brushes",
              items: tipTopObjectives,
            },
          ].map(({ title, items }) => (
            <div key={title}>
              <h3 className="text-columns__title">{title}</h3>
              <ul className="dash-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        />
      </Container>
    </section>
  );
}
