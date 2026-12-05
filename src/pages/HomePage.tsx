import Experience from "../components/home/Experience";
import Highlights from "../components/home/Highlights";
import Hero from "../components/home/Hero";
import Portfolio from "../components/home/Portfolio";
import Story from "../components/home/Story";
import VenturesMarquee from "../components/home/VenturesMarquee";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function HomePage() {
  useDocumentTitle("KragBuzz | Online Sportswear Company");

  return (
    <main id="main-content">
      <Hero />
      <Highlights />
      <Experience />
      <Story />
      <Portfolio />
      <VenturesMarquee />
    </main>
  );
}
