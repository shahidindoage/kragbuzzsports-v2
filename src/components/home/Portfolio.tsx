import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../../data/home";
import { cn } from "../../lib/cn";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Portfolio.css";

/** Asymmetric grid of brand cards. Each card slowly pans its image on hover. */
export default function Portfolio() {
  return (
    <section className="portfolio section-pad" id="brands">
      <Container>
        <SectionHeading
          className="portfolio__intro"
          eyebrow="The brand portfolio"
          title="Different lanes."
          accent="One bigger picture."
        >
          From sportswear and retail to sports media, manufacturing and the people behind it all -
          five names shaping the KragBuzz story.
        </SectionHeading>

        <div className="portfolio-grid">
          {portfolio.map((brand) => (
            <a
              className={cn("portfolio-card", `portfolio-card--${brand.size}`)}
              href={brand.href}
              key={brand.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`Explore ${brand.name}`}
            >
              <img
                className="portfolio-card__image"
                src={brand.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="portfolio-card__veil" aria-hidden="true" />
              <span className="portfolio-card__body">
                <span className="portfolio-card__identity">
                  <span>
                    <strong>{brand.name}</strong>
                    <small>{brand.category}</small>
                  </span>
                </span>
                <span className="portfolio-card__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
