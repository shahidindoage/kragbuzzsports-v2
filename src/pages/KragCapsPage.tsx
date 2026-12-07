import bannerImage from "../assets/hero/hero-4.png";
import bannerImageMobile from "../assets/hero/hero-4-mobile.png";
import Intro from "../components/kragcaps/Intro";
import Process from "../components/kragcaps/Process";
import Range from "../components/kragcaps/Range";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { kragcapsCta } from "../data/kragcaps";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function KragCapsPage() {
  useDocumentTitle("KragCaps | Caps & Hats | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Caps & hats"
        title="Krag"
        accent="Caps."
        description="Custom headwear for teams, corporates and everyday wear - quality oriented, cost effective and delivered on time."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Process />
      <Range />
      <CtaBand
        eyebrow="Place an order"
        title="Headwear made"
        accent="to your need."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {kragcapsCta}
      </CtaBand>
    </main>
  );
}
