import bannerImage from "../assets/hero/hero-2.png";
import bannerImageMobile from "../assets/hero/hero-2-mobile.png";
import Intro from "../components/foundation/Intro";
import Programmes from "../components/foundation/Programmes";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { foundationCta } from "../data/foundationForChildren";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function FoundationForChildrenPage() {
  useDocumentTitle("Foundation for Children | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Kragbuzz Sports & Fitness Foundation"
        title="Every child,"
        accent="a sporting chance."
        description="Mentorship, sports education, scholarships and support - so young athletes can follow their dreams, whatever their circumstances."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Programmes />
      <CtaBand
        eyebrow="Get involved"
        title="Help a young athlete"
        accent="take the field."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {foundationCta}
      </CtaBand>
    </main>
  );
}
