import { useState } from "react";
import { productCategories, type ProductCategory } from "../../data/productCategory";
import { useReveal } from "../../hooks/useReveal";
import Container from "../ui/Container";
import ImageCard from "../ui/ImageCard";
import Lightbox from "../ui/Lightbox";
import MoreTile from "../ui/MoreTile";
import "./Categories.css";

/** Photos shown at first, and added per click. */
const STEP = 7;

function Category({ category, index }: { category: ProductCategory; index: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const total = category.images.length;
  const { visibleCount, nextBatch, hasMore, showMore } = useReveal(total, STEP);
  const visible = category.images.slice(0, visibleCount);

  return (
    <section
      className="product-category"
      id={category.slug}
      aria-labelledby={`${category.slug}-title`}
    >
      <Container>
        <header className="product-category__header">
          <span className="product-category__number">{String(index + 1).padStart(2, "0")}</span>
          <div className="product-category__heading">
            <h2 className="product-category__title" id={`${category.slug}-title`}>
              {category.title}
            </h2>
            <p className="product-category__text">{category.text}</p>
          </div>
          <p className="product-category__meta">
            {total} piece{total === 1 ? "" : "s"}
          </p>
        </header>

        <ul className="product-category__grid">
          {visible.map((src, photoIndex) => (
            <ImageCard
              key={src}
              card={{
                image: src,
                alt: `${category.title}: ${category.names[photoIndex] ?? "product"}`,
                title: category.names[photoIndex] ?? "Product",
              }}
              ratio="1 / 1"
              fit="contain"
              onOpen={() => setSelected(photoIndex)}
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
      </Container>

      {selected !== null ? (
        <Lightbox
          images={category.images.map((src, photoIndex) => ({
            src,
            alt: `${category.title}: ${category.names[photoIndex] ?? "product"}`,
          }))}
          index={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}

/** "Product category": each range in turn, with its photos. */
export default function Categories() {
  return (
    <div className="product-categories">
      {productCategories.map((category, index) => (
        <Category key={category.slug} category={category} index={index} />
      ))}
    </div>
  );
}
