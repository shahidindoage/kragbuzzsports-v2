import { useState } from "react";
import { anjuArtwork, anjuArtworkIntro } from "../../data/anjuGupta";
import Container from "../ui/Container";
import MoreTile from "../ui/MoreTile";
import SectionHeading from "../ui/SectionHeading";
import "./Artwork.css";

/** Works shown before the visitor asks for the rest; with the "more" tile this fills two rows of eight. */
const VISIBLE_COUNT = 15;
/** Works added by each press on the "more" tile, so it keeps filling whole rows. */
const STEP = 16;

/** Mosaic of the studio's works; the "more" tile adds two rows at a time. */
export default function Artwork() {
  const [revealed, setRevealed] = useState(VISIBLE_COUNT);
  const total = anjuArtwork.length;
  const shown = Math.min(revealed, total);
  const nextBatch = Math.min(STEP, total - shown);

  return (
    <section className="artwork section-pad" aria-label="Artwork">
      <Container>
        <SectionHeading
          className="artwork__intro"
          eyebrow="Her work"
          title="Her"
          accent="artwork."
        >
          {anjuArtworkIntro}
        </SectionHeading>

        <ul className="artwork__grid">
          {anjuArtwork.slice(0, shown).map((src) => (
            <li key={src}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </li>
          ))}

          {nextBatch > 0 ? (
            <li>
              <MoreTile onClick={() => setRevealed(shown + STEP)}>
                View {nextBatch} more
              </MoreTile>
            </li>
          ) : null}
        </ul>
      </Container>
    </section>
  );
}
