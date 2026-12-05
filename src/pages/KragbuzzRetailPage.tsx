import bannerImage from "../assets/hero/hero-retail.jpg";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import Experience from "../components/retail/Experience";
import Highlights from "../components/retail/Highlights";
import Intro from "../components/retail/Intro";
import { retailCta, retailWebsite } from "../data/retail";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function KragbuzzRetailPage() {
  useDocumentTitle("Kragbuzz Retail | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Multi-sport store"
        title="Kragbuzz"
        accent="retail."
        description="A one-stop sports store in Noida - clothing, equipment, accessories and footwear for every sport, handpicked for quality and value."
        image={bannerImage}
      />
      <Intro />
      <Highlights />
      <Experience />
      <CtaBand
        eyebrow="Visit us"
        title="Explore the world of sports"
        accent="with Kragbuzz Retail."
        buttonLabel="Visit Website"
        buttonHref={retailWebsite}
        external
      >
        {retailCta}
      </CtaBand>
    </main>
  );
}
