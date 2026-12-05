import bannerImage from "../assets/hero/hero-sports-management.jpg";
import PageHero from "../components/ui/PageHero";
import Destinations from "../components/sports-management/Destinations";
import Intro from "../components/sports-management/Intro";
import Services from "../components/sports-management/Services";
import TourTypes from "../components/sports-management/TourTypes";
import Tourism from "../components/sports-management/Tourism";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function SportsManagementPage() {
  useDocumentTitle("Sports Management | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Kragbuzz Sports Management"
        title="Sports"
        accent="management."
        description="Personalised training, talent representation, sponsorships, events and sports tourism - so athletes can focus on the game."
        image={bannerImage}
      />
      <Intro />
      <Services />
      <Tourism />
      <TourTypes />
      <Destinations />
    </main>
  );
}
