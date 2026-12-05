import { useId, type ReactNode } from "react";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import "./PageHero.css";

type PageHeroProps = {
  /** Small uppercase label shown above the title. */
  eyebrow: ReactNode;
  /** Main title, in the light color. */
  title: ReactNode;
  /** Closing part of the title, highlighted in the primary color. */
  accent?: ReactNode;
  /** Supporting line under the title. */
  description?: ReactNode;
  /** Banner photo, ideally with its subject on the right. */
  image: string;
  /** Optional portrait crop of the photo for small screens. */
  mobileImage?: string;
};

/** Full-width banner that opens every inner page. */
export default function PageHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  mobileImage,
}: PageHeroProps) {
  const titleId = useId();

  return (
    <section className="page-hero" aria-labelledby={titleId}>
      <div className="page-hero__image" aria-hidden="true">
        <picture>
          {mobileImage ? <source media="(max-width: 850px)" srcSet={mobileImage} /> : null}
          <img src={image} alt="" fetchPriority="high" decoding="async" />
        </picture>
      </div>

      <Container className="page-hero__inner">
        <div className="page-hero__copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id={titleId} className="page-hero__title">
            {accent ? (
              <>
                {title} <em>{accent}</em>
              </>
            ) : (
              title
            )}
          </h1>
          {description ? <p className="page-hero__description">{description}</p> : null}
        </div>
      </Container>
    </section>
  );
}
