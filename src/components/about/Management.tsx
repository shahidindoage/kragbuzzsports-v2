import { management } from "../../data/about";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TeamCard from "./TeamCard";
import "./Management.css";

/** "Our Management": the three leaders of the group. */
export default function Management() {
  return (
    <section className="management section-pad" id="management" aria-label="Our management">
      <Container>
        <SectionHeading
          className="management__intro"
          eyebrow="Leadership"
          title="Our"
          accent="management."
        />

        <ul className="management__grid">
          {management.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
