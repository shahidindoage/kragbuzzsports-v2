import { kragcapsProcess } from "../../data/kragcaps";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Process.css";

/** "How do we work?": the six steps from brief to delivery. */
export default function Process() {
  return (
    <section className="kragcaps-process section-pad" aria-label="How we work">
      <Container>
        <SectionHeading
          className="kragcaps-process__intro"
          eyebrow="Our process"
          title="How do"
          accent="we work?"
        >
          Every order follows the same six steps, so you know exactly what happens to your caps
          from the first conversation to the delivery.
        </SectionHeading>

        <ol className="process-list">
          {kragcapsProcess.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="process-step__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
