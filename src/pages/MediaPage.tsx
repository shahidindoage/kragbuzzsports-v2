import bannerImage from "../assets/hero/hero-3.png";
import bannerImageMobile from "../assets/hero/hero-3-mobile.png";
import Coverage from "../components/media/Coverage";
import Intro from "../components/media/Intro";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function MediaPage() {
  useDocumentTitle("Media | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="News & media"
        title="KragBuzz"
        accent="in the media."
        description="Interviews, features and mentions of KragBuzz and our founder, Arjun Gupta, across publications, TV and podcasts."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Coverage />
    </main>
  );
}
