import bannerImage from "../assets/hero/hero-1.png";
import bannerImageMobile from "../assets/hero/hero-1-mobile.png";
import ContactForm from "../components/contact/ContactForm";
import MapEmbed from "../components/contact/MapEmbed";
import ReachUs from "../components/contact/ReachUs";
import PageHero from "../components/ui/PageHero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ContactPage() {
  useDocumentTitle("Contact Us | KragBuzz");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact us"
        title="Let’s"
        accent="talk."
        description="If you have any questions, concerns or issues, we’d love to hear from you. Get in touch and we’ll get back to you."
        image={bannerImage}
        mobileImage={bannerImageMobile}
      />
      <ReachUs />
      <ContactForm />
      <MapEmbed />
    </main>
  );
}
