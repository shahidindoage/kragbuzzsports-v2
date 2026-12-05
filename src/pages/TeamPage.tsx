import bannerImage from "../assets/hero/hero-3.png";
import bannerImageMobile from "../assets/hero/hero-3-mobile.png";
import Container from "../components/ui/Container";
import PageHero from "../components/ui/PageHero";
import Profile from "../components/team/Profile";
import { teamProfiles } from "../data/team";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function TeamPage() {
  useDocumentTitle("Our Management | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Leadership"
        title="Our"
        accent="management."
        description="The family behind RCG Group - their education, their years in sport and what they bring to KragBuzz."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <section className="profiles section-pad" aria-label="Management profiles">
        <Container>
          {teamProfiles.map((profile, index) => (
            <Profile key={profile.name} profile={profile} reverse={index % 2 === 1} />
          ))}
        </Container>
      </section>
    </main>
  );
}
