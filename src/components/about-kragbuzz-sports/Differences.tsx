import { ArrowUpRight } from "lucide-react";
import { kragbuzzSportsDifferences } from "../../data/aboutKragbuzzSports";
import Container from "../ui/Container";
import NavLink from "../ui/NavLink";
import SectionHeading from "../ui/SectionHeading";
import "./Differences.css";

/** "How are we different?": the six reasons, each with its photo. */
export default function Differences() {
  return (
    <section className="kbs-differences section-pad" aria-label="How are we different">
      <Container>
        <SectionHeading
          className="kbs-differences__intro"
          eyebrow="The KragBuzz edge"
          title="How are"
          accent="we different?"
        >
          Six things our clients tell us keep them coming back - from the first email to the final
          delivery.
        </SectionHeading>

        <ul className="difference-grid">
          {kragbuzzSportsDifferences.map((item) => (
            <li className="difference-card" key={item.title}>
              <div className="difference-card__media">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              </div>
              <div className="difference-card__body">
                <h3 className="difference-card__title">{item.title}</h3>
                <p className="difference-card__text">{item.text}</p>
                <NavLink className="editorial-link difference-card__link" href={item.href}>
                  Learn more <ArrowUpRight aria-hidden="true" />
                </NavLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
