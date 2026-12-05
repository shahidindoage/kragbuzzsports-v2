import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import "./MediaText.css";

type MediaTextProps = {
  image: string;
  alt: string;
  /** Shown next to the photo. */
  children: ReactNode;
  /** Puts the photo on the right instead of the left (on wide screens). */
  reverse?: boolean;
  /**
   * "fill": the photo is at least 470px tall and grows with the text.
   * "landscape": the photo keeps a 3:2 shape and grows with the text.
   * "square": a fixed square, kept compact.
   * "logo": the logo sits whole on the page colour, inside the red offset block.
   */
  frame?: "fill" | "landscape" | "square" | "logo";
  /** Vertical alignment of the text when it is shorter than the photo. */
  align?: "center" | "start";
  className?: string;
};

/** Photo beside a block of text. The photo carries the solid red offset block. */
export default function MediaText({
  image,
  alt,
  children,
  reverse,
  frame = "fill",
  align = "center",
  className,
}: MediaTextProps) {
  return (
    <div
      className={cn(
        "media-text",
        `media-text--${frame}`,
        `media-text--${align}`,
        reverse && "media-text--reverse",
        className,
      )}
    >
      <div className="media-text__figure">
        <img src={image} alt={alt} loading="lazy" decoding="async" />
      </div>
      <div className="media-text__content">{children}</div>
    </div>
  );
}
