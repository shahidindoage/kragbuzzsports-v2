import { ArrowUpRight } from "lucide-react";
import { highlights } from "../../data/home";
import { cn } from "../../lib/cn";
import Container from "../ui/Container";
import "./Highlights.css";

/** Three linked credentials shown on a primary-colored band under the hero. */
export default function Highlights() {
  return (
    <section className="highlights" id="highlights" aria-label="KragBuzz highlights">
      <Container className="highlights__grid">
        {highlights.map((highlight) => (
          <a className="highlight" key={highlight.number} href={highlight.href}>
            <span className="highlight__number">{highlight.number}</span>
            <span
              className={cn(
                "highlight__symbol",
                highlight.symbol === "₹" && "highlight__symbol--rupee",
              )}
            >
              {highlight.symbol}
            </span>
            <span className="highlight__copy">
              <strong>{highlight.title}</strong>
              <small>{highlight.description}</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </Container>
    </section>
  );
}
