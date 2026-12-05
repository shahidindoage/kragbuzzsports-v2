import { infrastructureVideos, videoTourIntro } from "../../data/infrastructure";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import VideoGrid from "../ui/VideoGrid";
import "./VideoTour.css";

/** "Experience Kragbuzz like never before": the videos from the original page. */
export default function VideoTour() {
  return (
    <section className="video-tour section-pad" aria-label="Video tour">
      <Container>
        <SectionHeading
          className="video-tour__intro"
          eyebrow="Video tour"
          title="Experience Kragbuzz"
          accent="like never before."
        >
          {videoTourIntro}
        </SectionHeading>

        <VideoGrid videos={infrastructureVideos} />
      </Container>
    </section>
  );
}
