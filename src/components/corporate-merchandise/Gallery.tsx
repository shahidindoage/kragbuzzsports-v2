import { useState } from "react";
import {
  corporateMerchandiseGallery,
  corporateMerchandiseGalleryIntro,
} from "../../data/corporateMerchandise";
import { useReveal } from "../../hooks/useReveal";
import Container from "../ui/Container";
import Lightbox from "../ui/Lightbox";
import MoreTile from "../ui/MoreTile";
import SectionHeading from "../ui/SectionHeading";
import "./Gallery.css";

/** Photos shown at first, and added per click. */
const STEP = 7;

/** The merchandise wall; a photo opens in the lightbox. */
export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const total = corporateMerchandiseGallery.length;
  const { visibleCount, nextBatch, hasMore, showMore } = useReveal(total, STEP);
  const visible = corporateMerchandiseGallery.slice(0, visibleCount);

  return (
    <section className="merch-gallery section-pad" aria-label="Our merchandise">
      <Container>
        <SectionHeading
          className="merch-gallery__intro"
          eyebrow="What we make"
          title="Merchandise"
          accent="for every brief."
        >
          {corporateMerchandiseGalleryIntro}
        </SectionHeading>

        <ul className="merch-gallery__grid">
          {visible.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                className="merch-gallery__item"
                aria-label={`Open merchandise photo ${index + 1} of ${total}`}
                onClick={() => setSelected(index)}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}

          {hasMore ? (
            <li>
              <MoreTile className="more-tile--fill" onClick={showMore}>
                View {nextBatch} more
              </MoreTile>
            </li>
          ) : null}
        </ul>
      </Container>

      {selected !== null ? (
        <Lightbox
          images={corporateMerchandiseGallery.map((src, index) => ({
            src,
            alt: `KragBuzz corporate merchandise, photo ${index + 1} of ${total}`,
          }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
