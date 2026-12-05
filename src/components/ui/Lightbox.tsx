import { useEffect, useId } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Modal from "./Modal";
import "./Lightbox.css";

export type LightboxImage = { src: string; alt: string };

type LightboxProps = {
  images: LightboxImage[];
  /** Index of the image on show. */
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

/** Full-size viewer for a list of images. The buttons and the arrow keys move between them. */
export default function Lightbox({ images, index, onSelect, onClose }: LightboxProps) {
  const titleId = useId();
  const image = images[index];
  const previous = (index - 1 + images.length) % images.length;
  const next = (index + 1) % images.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onSelect(previous);
      if (event.key === "ArrowRight") onSelect(next);
    };

    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [previous, next, onSelect]);

  return (
    <Modal className="modal--lightbox" labelledBy={titleId} onClose={onClose}>
      <h2 className="sr-only" id={titleId}>
        Photo viewer
      </h2>

      <figure className="lightbox">
        <img className="lightbox__image" src={image.src} alt={image.alt} />
        <button
          type="button"
          className="lightbox__button lightbox__button--previous"
          aria-label="Previous photo"
          onClick={() => onSelect(previous)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="lightbox__button lightbox__button--next"
          aria-label="Next photo"
          onClick={() => onSelect(next)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </figure>

      <p className="lightbox__count">
        {index + 1} / {images.length}
      </p>
    </Modal>
  );
}
