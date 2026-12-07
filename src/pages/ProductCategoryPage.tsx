import bannerImage from "../assets/hero/hero-2.png";
import bannerImageMobile from "../assets/hero/hero-2-mobile.png";
import Categories from "../components/product-category/Categories";
import Overview from "../components/product-category/Overview";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { productCategoryCta } from "../data/productCategory";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ProductCategoryPage() {
  useDocumentTitle("Product Category | KragBuzz Sports | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="KragBuzz Sports"
        title="Product"
        accent="category."
        description="Campaigning, friends and family, promotional, school, team, tournament and work wear - seven ranges, all cut and sewn in-house."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Overview />
      <Categories />
      <CtaBand
        eyebrow="Place an order"
        title="Your range,"
        accent="your colours."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {productCategoryCta}
      </CtaBand>
    </main>
  );
}
