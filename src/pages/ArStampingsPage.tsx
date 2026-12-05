import bannerImage from "../assets/hero/hero-1.png";
import bannerImageMobile from "../assets/hero/hero-1-mobile.png";
import Intro from "../components/ar-stampings/Intro";
import Machines from "../components/ar-stampings/Machines";
import Products from "../components/ar-stampings/Products";
import Strengths from "../components/ar-stampings/Strengths";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { arCta } from "../data/arStampings";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ArStampingsPage() {
  useDocumentTitle("A.R. Stampings | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Electrical stampings, Delhi"
        title="A.R."
        accent="Stampings."
        description="A small scale manufacturing unit in Delhi, producing high quality stampings and wound stators for O.E.M. supplies."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Products />
      <Machines />
      <Strengths />
      <CtaBand
        eyebrow="O.E.M. supplies"
        title="High quality stampings"
        accent="and wound stators."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {arCta}
      </CtaBand>
    </main>
  );
}
