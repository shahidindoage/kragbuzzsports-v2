import bannerImage from "../assets/hero/hero-1.png";
import bannerImageMobile from "../assets/hero/hero-1-mobile.png";
import Intro from "../components/kb-communications/Intro";
import Services from "../components/kb-communications/Services";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { kbCta } from "../data/kbCommunications";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function KbCommunicationsPage() {
  useDocumentTitle("KB Communications | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Branding and marketing agency"
        title="KB"
        accent="Communications."
        description="Creating and building a brand that builds and sustains trust - branding, content, digital marketing, PR and web design."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Services />
      <CtaBand
        eyebrow="Work with us"
        title="Let’s build a brand"
        accent="that sustains trust."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {kbCta}
      </CtaBand>
    </main>
  );
}
