import bannerImage from "../assets/hero/hero-4.png";
import bannerImageMobile from "../assets/hero/hero-4-mobile.png";
import BrandGrid from "../components/what-we-do/BrandGrid";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function WhatWeDoPage() {
  useDocumentTitle("What We Do | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Our brands & ventures"
        title="What we"
        accent="do."
        description="KragBuzz brings together sports, fitness, caps, sports media and a wider family of ventures."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <BrandGrid />
    </main>
  );
}
