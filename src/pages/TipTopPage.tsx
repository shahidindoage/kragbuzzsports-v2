import bannerImage from "../assets/tip-top/paint-texture.jpg";
import Bristles from "../components/tip-top/Bristles";
import Brushes from "../components/tip-top/Brushes";
import Intro from "../components/tip-top/Intro";
import WhyUs from "../components/tip-top/WhyUs";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { tipTopCta } from "../data/tipTop";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function TipTopPage() {
  useDocumentTitle("Tip Top Paint Brushes | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Paint brush makers since 2007"
        title="Tip Top"
        accent="Paint Brushes."
        description="One of the leading manufacturers and suppliers of 100% hand-made paint brushes, each one designed by experts to meet the highest quality benchmarks."
        image={bannerImage}
      />
      <Intro />
      <Bristles />
      <Brushes />
      <WhyUs />
      <CtaBand
        eyebrow="Setting up a paint brush unit"
        title="Consulting and"
        accent="technical assistance."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        {tipTopCta}
      </CtaBand>
    </main>
  );
}
