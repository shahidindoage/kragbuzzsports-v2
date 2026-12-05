import bannerImage from "../assets/hero/hero-kragfit.jpg";
import PageHero from "../components/ui/PageHero";
import Highlights from "../components/kragfit/Highlights";
import Intro from "../components/kragfit/Intro";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function KragfitPage() {
  useDocumentTitle("Kragfit | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="About Kragfit"
        title="Fitness,"
        accent="end to end."
        description="Apparel, equipment, nutrition and expert guidance - everything you need to stay fit, in one place."
        image={bannerImage}
      />
      <Intro />
      <Highlights />
    </main>
  );
}
