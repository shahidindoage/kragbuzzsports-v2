import bannerImage from "../assets/hero/hero-1.png";
import bannerImageMobile from "../assets/hero/hero-1-mobile.png";
import BrandStrip from "../components/about/BrandStrip";
import Journey from "../components/about/Journey";
import Management from "../components/about/Management";
import MissionVision from "../components/about/MissionVision";
import WhoWeAre from "../components/about/WhoWeAre";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function AboutPage() {
  useDocumentTitle("About Us | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="The RCG Group story"
        title="About"
        accent="us."
        description="From a stampings unit in 1995 to a family of sports brands - the people, the purpose and the brands behind KragBuzz."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Journey />
      <WhoWeAre />
      <MissionVision />
      <Management />
      <BrandStrip />
    </main>
  );
}
