import { useState } from "react";
import { whatWeDoItems, type WhatWeDoItem } from "../../data/whatWeDo";
import Container from "../ui/Container";
import BrandCard from "./BrandCard";
import BrandModal from "./BrandModal";
import "./BrandGrid.css";

/** Grid of brand cards; "Read more" on a card opens that brand in a pop-up. */
export default function BrandGrid() {
  const [selected, setSelected] = useState<WhatWeDoItem | null>(null);

  return (
    <section className="section-pad brand-section" aria-labelledby="what-we-do-title">
      <Container>
        <h2 id="what-we-do-title" className="sr-only">
          Brands and ventures
        </h2>

        <ul className="brand-grid">
          {whatWeDoItems.map((item, index) => (
            <BrandCard key={item.title} item={item} index={index} onReadMore={setSelected} />
          ))}
        </ul>
      </Container>

      {selected ? <BrandModal item={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
