import bannerImage from "../assets/hero/hero-2.png";
import bannerImageMobile from "../assets/hero/hero-2-mobile.png";
import Facilities from "../components/infrastructure/Facilities";
import Gallery from "../components/infrastructure/Gallery";
import VideoTour from "../components/infrastructure/VideoTour";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function InfrastructurePage() {
  useDocumentTitle("Infrastructure | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Inside KragBuzz"
        title="Our"
        accent="infrastructure."
        description="Training zones, showrooms, warehousing and logistics - take a look around the facilities behind KragBuzz."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Facilities />
      <Gallery />
      <VideoTour />
    </main>
  );
}
