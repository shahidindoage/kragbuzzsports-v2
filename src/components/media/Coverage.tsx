import { mediaIntro, mediaItems } from "../../data/media";
import Container from "../ui/Container";
import ArticleGrid from "../ui/ArticleGrid";
import SectionHeading from "../ui/SectionHeading";
import "./Coverage.css";

/** Cards shown at first: eight cards and the "more" tile fill three rows of three. */
const VISIBLE_COUNT = 8;

/** Cards added by each press on the tile: three more full rows. */
const BATCH_SIZE = 9;

/**
 * "Making headlines": every press feature and interview, each linking to the published article.
 * Eight cards show at first; "View 9 more articles" keeps adding nine until all are on the page.
 */
export default function Coverage() {
  return (
    <section className="coverage section-pad" aria-label="Media coverage">
      <Container>
        <SectionHeading
          className="coverage__intro"
          eyebrow="Press coverage"
          title="Making"
          accent="headlines."
        >
          {mediaIntro[1]}
        </SectionHeading>

        <ArticleGrid
          articles={mediaItems}
          collapsedCount={VISIBLE_COUNT}
          step={BATCH_SIZE}
          cta="View now"
          label={(item) => item.month || "Media coverage"}
        />
      </Container>
    </section>
  );
}
