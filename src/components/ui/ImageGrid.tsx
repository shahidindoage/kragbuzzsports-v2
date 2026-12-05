import { cn } from "../../lib/cn";
import ImageCard, { type ImageCardData } from "./ImageCard";
import "./ImageGrid.css";

type ImageGridProps = {
  cards: ImageCardData[];
  columns?: 2 | 3;
  /** Shape of every image frame, for example "3 / 1". */
  ratio: string;
  /** "contain" keeps the whole image inside the frame; "cover" fills the frame. */
  fit?: "contain" | "cover";
  /** When set, each card is a button that calls this with its card. */
  onOpen?: (card: ImageCardData) => void;
  /** Wording of the hint on cards that open. */
  openLabel?: string;
};

/** Image cards in rows of two or three. */
export default function ImageGrid({
  cards,
  columns = 3,
  ratio,
  fit,
  onOpen,
  openLabel,
}: ImageGridProps) {
  return (
    <ul className={cn("image-grid", `image-grid--${columns}`)}>
      {cards.map((card) => (
        <ImageCard
          key={card.title}
          card={card}
          ratio={ratio}
          fit={fit}
          onOpen={onOpen ? () => onOpen(card) : undefined}
          openLabel={openLabel}
        />
      ))}
    </ul>
  );
}
