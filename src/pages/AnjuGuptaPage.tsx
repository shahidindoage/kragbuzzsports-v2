import bannerImageMobile from "../assets/anju-gupta/portrait.jpg";
import bannerImage from "../assets/hero/hero-anju-gupta.jpg";
import Artwork from "../components/anju-gupta/Artwork";
import Intro from "../components/anju-gupta/Intro";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function AnjuGuptaPage() {
  useDocumentTitle("Anju Gupta’s Art & Craft Studio | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Art & craft studio"
        title="Anju Gupta’s"
        accent="Art & Craft Studio."
        description="A homemaker passionate about art and craft, with more than thirty art and craft forms and over 100 paintings to her name."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <Intro />
      <Artwork />
      <CtaBand
        eyebrow="Learn with her"
        title="Anyone with a love"
        accent="for art and craft."
        buttonLabel="Contact us"
        buttonHref="/contact-us"
      >
        Her diverse set of expertise makes her a prolific teacher, and her love for art and craft
        really makes her interested in tutor and nurture anyone who is interested in the same.
      </CtaBand>
    </main>
  );
}
