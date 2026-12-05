import { newsItems } from "../../data/news";
import Container from "../ui/Container";
import ArticleGrid from "../ui/ArticleGrid";
import SectionHeading from "../ui/SectionHeading";
import "./NewsGrid.css";

/** "What's happening": the latest news, each card linking to the published article. */
export default function NewsGrid() {
  return (
    <section className="news-grid-section section-pad" aria-label="News and events">
      <Container>
        <SectionHeading
          className="news-grid-section__intro"
          eyebrow="Latest news"
          title="What’s"
          accent="happening."
        >
          Announcements and coverage from KragBuzz Sports - new kit partners, tournaments and the
          people we work with.
        </SectionHeading>

        <ArticleGrid articles={newsItems} cta="Read more" />
      </Container>
    </section>
  );
}
