import { Maximize2 } from "lucide-react";
import { cn } from "../../lib/cn";
import "./ImageCard.css";

export type ImageCardData = {
  image: string;
  alt: string;
  title: string;
  /** A short text under the title; leave it out when there is none. */
  text?: string;
};

type ImageCardProps = {
  card: ImageCardData;
  /** Shape of the image frame, for example "3 / 1". */
  ratio: string;
  /** "contain" keeps the whole image inside the frame; "cover" fills the frame. */
  fit?: "contain" | "cover";
  /** When set, the whole card is a button that calls it, for example to open a larger view. */
  onOpen?: () => void;
  /** Wording of the hint shown on a card that opens. */
  openLabel?: string;
};

/** White card with an image on top, a title and a short text. */
export default function ImageCard({ card, ratio, fit = "cover", onOpen, openLabel }: ImageCardProps) {
  return (
    <li className={cn("image-card", `image-card--${fit}`)}>
      {onOpen ? (
        <button
          type="button"
          className="image-card__hit"
          aria-label={openLabel ? `${card.title}: ${openLabel}` : card.title}
          onClick={onOpen}
        />
      ) : null}

      <div className="image-card__inner">
        <div className="image-card__media" style={{ aspectRatio: ratio }}>
          <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />
        </div>

        <div className="image-card__body">
          <h3 className="image-card__title">{card.title}</h3>
          {card.text ? <p className="image-card__text">{card.text}</p> : null}
          {onOpen ? (
            <span className="image-card__hint">
              {openLabel} <Maximize2 aria-hidden="true" />
            </span>
          ) : null}
        </div>
      </div>
    </li>
  );
}
