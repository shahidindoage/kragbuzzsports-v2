import bannerImage from "../assets/hero/hero-4.png";
import bannerImageMobile from "../assets/hero/hero-4-mobile.png";
import Gallery from "../components/bag/Gallery";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { kragcapsCta } from "../data/kragcaps";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function BagPage() {
  useDocumentTitle("Bags | KragCaps | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="KragCaps"
        title="Bags"
        accent="for every day."
        description="Lab tops, shoe bags and backpacks - practical, well-made bags from the same team behind our caps and hats."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Gallery />
      <CtaBand
        eyebrow="Place an order"
        title="Bags made"
        accent="to your need."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {kragcapsCta}
      </CtaBand>
    </main>
  );
}
