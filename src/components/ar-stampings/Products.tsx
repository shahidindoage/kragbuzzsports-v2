import { useState } from "react";
import { arProducts } from "../../data/arStampings";
import Container from "../ui/Container";
import ImageGrid from "../ui/ImageGrid";
import Lightbox from "../ui/Lightbox";
import SectionHeading from "../ui/SectionHeading";
import "./Products.css";

/** "What we make": the product lines with their die charts; a card opens its chart in the lightbox. */
export default function Products() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="ar-products section-pad" aria-label="What we make">
      <Container>
        <SectionHeading
          className="ar-products__intro"
          eyebrow="Product range"
          title="What we"
          accent="make."
        >
          Each product line comes with the dies we run for it. Open a chart to read the sizes in
          full.
        </SectionHeading>

        <ImageGrid
          cards={arProducts}
          columns={2}
          ratio="3 / 1"
          fit="contain"
          openLabel="View chart"
          onOpen={(card) => setSelected(arProducts.indexOf(card))}
        />
      </Container>

      {selected !== null ? (
        <Lightbox
          images={arProducts.map((product) => ({ src: product.image, alt: product.alt }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
