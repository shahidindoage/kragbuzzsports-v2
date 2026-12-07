import bannerImage from "../assets/hero/hero-3.png";
import bannerImageMobile from "../assets/hero/hero-3-mobile.png";
import Differences from "../components/about-kragbuzz-sports/Differences";
import Highlights from "../components/about-kragbuzz-sports/Highlights";
import Intro from "../components/about-kragbuzz-sports/Intro";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { kragbuzzSportsCta } from "../data/aboutKragbuzzSports";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function AboutKragbuzzSportsPage() {
  useDocumentTitle("About KragBuzz Sports | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="KragBuzz Sports"
        title="Power, strength"
        accent="and force."
        description="Custom sportswear, team kits and corporate uniforms - cut, sewn, designed and printed in-house, to your specification."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Highlights />
      <Differences />
      <CtaBand
        eyebrow="Work with us"
        title="Outfit your team"
        accent="in KragBuzz."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {kragbuzzSportsCta}
      </CtaBand>
    </main>
  );
}
