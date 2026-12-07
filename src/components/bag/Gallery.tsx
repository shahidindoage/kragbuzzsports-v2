import { useState } from "react";
import { bagGallery, bagIntro } from "../../data/bag";
import Container from "../ui/Container";
import Lightbox from "../ui/Lightbox";
import SectionHeading from "../ui/SectionHeading";
import "./Gallery.css";

/** "Bags": the bag range, each photo opening in the lightbox. */
export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const total = bagGallery.length;

  return (
    <section className="bag-gallery section-pad" aria-label="Our bags">
      <Container>
        <SectionHeading
          className="bag-gallery__intro"
          eyebrow="Our range"
          title="Bags"
          accent="for every day."
        >
          {bagIntro}
        </SectionHeading>

        <ul className="bag-gallery__grid">
          {bagGallery.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                className="bag-gallery__item"
                aria-label={`Open bag photo ${index + 1} of ${total}`}
                onClick={() => setSelected(index)}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      </Container>

      {selected !== null ? (
        <Lightbox
          images={bagGallery.map((src, index) => ({
            src,
            alt: `KragCaps bag, photo ${index + 1} of ${total}`,
          }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
