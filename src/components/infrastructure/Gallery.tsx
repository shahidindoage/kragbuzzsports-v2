import { useState } from "react";
import { galleryIntro, infrastructureGallery } from "../../data/infrastructure";
import Container from "../ui/Container";
import Lightbox from "../ui/Lightbox";
import MoreTile from "../ui/MoreTile";
import SectionHeading from "../ui/SectionHeading";
import "./Gallery.css";

/** Photos shown before the visitor asks for the rest. */
const VISIBLE_COUNT = 7;

/** Photo wall of the facilities; a photo opens in the lightbox. */
export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const total = infrastructureGallery.length;
  const hiddenCount = total - VISIBLE_COUNT;
  const visible = expanded ? infrastructureGallery : infrastructureGallery.slice(0, VISIBLE_COUNT);

  return (
    <section className="gallery section-pad" aria-label="Infrastructure gallery">
      <Container>
        <SectionHeading
          className="gallery__intro"
          eyebrow="Photo gallery"
          title="A glimpse into our"
          accent="infrastructure."
        >
          {galleryIntro}
        </SectionHeading>

        <ul className="gallery__grid">
          {visible.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                className="gallery__item"
                aria-label={`Open photo ${index + 1} of ${total}`}
                onClick={() => setSelected(index)}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}

          {!expanded && hiddenCount > 0 ? (
            <li>
              <MoreTile className="more-tile--photo" onClick={() => setExpanded(true)}>
                View {hiddenCount} more photo{hiddenCount === 1 ? "" : "s"}
              </MoreTile>
            </li>
          ) : null}
        </ul>
      </Container>

      {selected !== null ? (
        <Lightbox
          images={infrastructureGallery.map((src, index) => ({
            src,
            alt: `KragBuzz infrastructure, photo ${index + 1} of ${total}`,
          }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
