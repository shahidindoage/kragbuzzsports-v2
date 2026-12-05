import bannerImage from "../assets/hero/hero-video.jpg";
import VideoLibrary from "../components/video/VideoLibrary";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function VideoPage() {
  useDocumentTitle("Videos | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Behind the scenes"
        title="KragBuzz"
        accent="on camera."
        description="From the factory floor to the cricket field - watch how our sportswear is made and where it ends up."
        image={bannerImage}
      />
      <VideoLibrary />
    </main>
  );
}
