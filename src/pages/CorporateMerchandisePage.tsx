import Gallery from "../components/corporate-merchandise/Gallery";
import Intro from "../components/corporate-merchandise/Intro";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { corporateMerchandiseBanner, corporateMerchandiseCta } from "../data/corporateMerchandise";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function CorporateMerchandisePage() {
  useDocumentTitle("Corporate Merchandise | KragBuzz Sports | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="KragBuzz Sports"
        title="Corporate"
        accent="merchandise."
        description="Branded apparel, headwear, bags, drinkware, stationery and awards - curated merchandise that carries your name into daily use."
        image={corporateMerchandiseBanner}
      />
      <Intro />
      <Gallery />
      <CtaBand
        eyebrow="Start a brief"
        title="Put your brand"
        accent="on something useful."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {corporateMerchandiseCta}
      </CtaBand>
    </main>
  );
}
