import { tipTopBristles } from "../../data/tipTop";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TextColumns from "../ui/TextColumns";
import "./Bristles.css";

/** "Bristles of our brushes": the Chinese and the Indian bristles, one per column. */
export default function Bristles() {
  return (
    <section className="tip-top-bristles section-pad" aria-label="Bristles of our brushes">
      <Container>
        <SectionHeading
          className="tip-top-bristles__intro"
          eyebrow="Two kinds of bristle"
          title="Bristles of"
          accent="our brushes."
        />

        <TextColumns
          columns={tipTopBristles.map((paragraphs) => (
            <div className="rich-text" key={paragraphs[0]}>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        />
      </Container>
    </section>
  );
}
