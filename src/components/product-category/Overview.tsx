import { productCategories, productCategoryIntro } from "../../data/productCategory";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Overview.css";

/** Opening of the page: what the ranges cover, plus a jump menu to each one. */
export default function Overview() {
  return (
    <section className="product-overview section-pad" aria-label="Product categories">
      <Container>
        <SectionHeading
          className="product-overview__intro"
          eyebrow="What we make"
          title="Seven ranges,"
          accent="one workshop."
        >
          {productCategoryIntro}
        </SectionHeading>

        <nav className="product-overview__nav" aria-label="Jump to a category">
          <ol className="product-overview__list">
            {productCategories.map((category, index) => (
              <li key={category.slug}>
                <a className="product-overview__link" href={`#${category.slug}`}>
                  <span className="product-overview__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="product-overview__label">{category.title}</span>
                  <span className="product-overview__count">{category.images.length}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}
