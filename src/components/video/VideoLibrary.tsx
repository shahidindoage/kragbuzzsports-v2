import { videoIntro, videos } from "../../data/video";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import VideoGrid from "../ui/VideoGrid";
import "./VideoLibrary.css";

/** "KragBuzz in motion": the four videos from the original page. */
export default function VideoLibrary() {
  return (
    <section className="video-library section-pad" aria-label="Videos">
      <Container>
        <SectionHeading
          className="video-library__intro"
          eyebrow="Video library"
          title="KragBuzz"
          accent="in motion."
        >
          {videoIntro}
        </SectionHeading>

        <VideoGrid videos={videos} />
      </Container>
    </section>
  );
}
