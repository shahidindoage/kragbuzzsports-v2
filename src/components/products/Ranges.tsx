import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  productRanges,
  productsApproach,
  productsCraft,
  productsSteps,
  type ProductRange,
} from "../../data/products";
import { useReveal } from "../../hooks/useReveal";
import Container from "../ui/Container";
import ImageCard from "../ui/ImageCard";
import Lightbox from "../ui/Lightbox";
import MoreTile from "../ui/MoreTile";
import NavLink from "../ui/NavLink";
import SectionHeading from "../ui/SectionHeading";
import "./Ranges.css";

/** Cards shown at first, and added per click. */
const STEP = 7;

function Range({ range, index }: { range: ProductRange; index: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const { visibleCount, nextBatch, hasMore, showMore } = useReveal(range.items.length, STEP);
  const visible = range.items.slice(0, visibleCount);

  return (
    <section
      className="product-range"
      id={range.slug}
      aria-labelledby={`${range.slug}-title`}
    >
      <header className="product-range__header">
        <span className="product-range__number">{String(index + 1).padStart(2, "0")}</span>
        <div className="product-range__heading">
          <h3 className="product-range__title" id={`${range.slug}-title`}>
            {range.title}
          </h3>
          <p className="product-range__text">{range.text}</p>
        </div>
        <p className="product-range__meta">{range.items.length} styles</p>
      </header>

      <ul className="product-range__grid">
        {visible.map((item, itemIndex) => (
          <ImageCard
            key={`${item.title}-${itemIndex}`}
            card={item}
            ratio="1 / 1"
            fit="contain"
            onOpen={() => setSelected(itemIndex)}
            openLabel="View larger"
          />
        ))}

        {hasMore ? (
          <li>
            <MoreTile className="more-tile--fill" onClick={showMore}>
              View {nextBatch} more
            </MoreTile>
          </li>
        ) : null}
      </ul>

      {selected !== null ? (
        <Lightbox
          images={range.items.map((item) => ({ src: item.image, alt: item.alt }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}

/** "Our products": men's, women's and accessories, then how an order runs. */
export default function Ranges() {
  return (
    <section className="product-ranges section-pad" aria-label="Our products">
      <Container>
        <SectionHeading
          className="product-ranges__intro"
          eyebrow="Our products"
          title="Men, women"
          accent="and accessories."
        >
          Three lines, one set of fabrics and finishes. Pick the styles you need and we cut them
          in your colours, with your logo.
        </SectionHeading>

        {productRanges.map((range, index) => (
          <Range key={range.slug} range={range} index={index} />
        ))}

        <div className="product-ranges__craft">
          <div className="rich-text">
            {productsCraft.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="product-ranges__aside">
            <h3 className="product-ranges__aside-title">Ordering with us</h3>
            <div className="rich-text">
              {productsApproach.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <NavLink className="editorial-link" href="/product-category">
              Browse the ranges <ArrowUpRight aria-hidden="true" />
            </NavLink>
          </div>
        </div>

        <ol className="product-ranges__steps">
          {productsSteps.map((step, index) => (
            <li className="product-ranges__step" key={step.title}>
              <span className="product-ranges__step-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="product-ranges__step-title">{step.title}</h3>
              <p className="product-ranges__step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
