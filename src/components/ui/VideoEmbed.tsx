import { useState } from "react";
import { Play } from "lucide-react";
import "./VideoEmbed.css";

type VideoEmbedProps = {
  /** YouTube video id. */
  id: string;
  title: string;
  /** Image shown until the visitor presses play. */
  poster: string;
};

/** YouTube video that only loads once the visitor presses play on its poster. */
export default function VideoEmbed({ id, title, poster }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video-embed">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          className="video-embed__cover"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
        >
          <img src={poster} alt="" loading="lazy" decoding="async" />
          <span className="video-embed__play">
            <Play aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
