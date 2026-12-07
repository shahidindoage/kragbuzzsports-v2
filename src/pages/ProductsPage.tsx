import bannerImage from "../assets/hero/hero-4.png";
import bannerImageMobile from "../assets/hero/hero-4-mobile.png";
import Intro from "../components/products/Intro";
import Ranges from "../components/products/Ranges";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { productsCta } from "../data/products";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ProductsPage() {
  useDocumentTitle("Products | KragBuzz Sports | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="KragBuzz Sports"
        title="Apparels"
        accent="and accessories."
        description="Polos, tees, trousers, tracksuits, headwear and bags - a full product line of sports apparel, customised to your colours and logo."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Ranges />
      <CtaBand
        eyebrow="Place an order"
        title="Kit built"
        accent="for your team."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {productsCta}
      </CtaBand>
    </main>
  );
}
