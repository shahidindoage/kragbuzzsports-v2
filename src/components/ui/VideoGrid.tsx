import VideoEmbed from "./VideoEmbed";
import "./VideoGrid.css";

export type VideoItem = {
  /** YouTube video id. */
  id: string;
  /** Full name of the video, used by the player. */
  title: string;
  /** Image shown until the visitor presses play. */
  poster: string;
  /** Line under the video; the full title when left out. */
  caption?: string;
};

type VideoGridProps = {
  videos: VideoItem[];
};

/** Videos in rows of two, each with a caption underneath. */
export default function VideoGrid({ videos }: VideoGridProps) {
  return (
    <ul className="video-grid">
      {videos.map((video) => (
        <li key={video.id}>
          <VideoEmbed id={video.id} title={video.title} poster={video.poster} />
          <p className="video-grid__caption">{video.caption ?? video.title}</p>
        </li>
      ))}
    </ul>
  );
}
