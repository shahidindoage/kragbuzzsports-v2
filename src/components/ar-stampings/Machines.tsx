import { arMachines } from "../../data/arStampings";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Machines.css";

/** "We have installed the following Machines": the twenty machines on the floor. */
export default function Machines() {
  return (
    <section className="ar-machines section-pad" aria-label="Machines we have installed">
      <Container>
        <SectionHeading
          className="ar-machines__intro"
          eyebrow="On the floor"
          title="Machines"
          accent="we have installed."
        />

        <ol className="machine-list">
          {arMachines.map((machine) => (
            <li key={machine}>{machine}</li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
