import { useId, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "./Button";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import "./CtaBand.css";

type CtaBandProps = {
  eyebrow: ReactNode;
  /** Main title, in the light color. */
  title: ReactNode;
  /** Closing part of the title, highlighted in the primary color. */
  accent: ReactNode;
  /** Supporting line next to the button. */
  children: ReactNode;
  buttonLabel: string;
  buttonHref: string;
  /** Opens the button in a new tab. */
  external?: boolean;
};

/** Dark band that closes a page: title, a short text and one button. */
export default function CtaBand({
  eyebrow,
  title,
  accent,
  children,
  buttonLabel,
  buttonHref,
  external,
}: CtaBandProps) {
  const titleId = useId();

  return (
    <section className="cta-band section-pad" aria-labelledby={titleId}>
      <Container className="cta-band__inner">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="section-title" id={titleId}>
            {title}
            <br />
            <span>{accent}</span>
          </h2>
        </div>

        <div className="cta-band__body">
          <p>{children}</p>
          <Button
            variant="primary"
            size="lg"
            href={buttonHref}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
          >
            {buttonLabel} <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
