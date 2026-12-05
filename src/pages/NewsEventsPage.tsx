import bannerImage from "../assets/hero/hero-4.png";
import bannerImageMobile from "../assets/hero/hero-4-mobile.png";
import NewsGrid from "../components/news/NewsGrid";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NewsEventsPage() {
  useDocumentTitle("News & Events | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Press room"
        title="News &"
        accent="events."
        description="The latest from KragBuzz Sports - league partnerships, team kits and the milestones along the way."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <NewsGrid />
    </main>
  );
}
