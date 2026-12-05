import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  /** Small uppercase label above the title. */
  eyebrow: ReactNode;
  /** First line of the title, in the foreground color. */
  title: ReactNode;
  /** Second line of the title, highlighted in the primary color. */
  accent: ReactNode;
  /** Supporting paragraph shown to the right of the title. */
  children?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  children,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-intro", className)}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="section-title">
          {title}
          <br />
          <span>{accent}</span>
        </h2>
      </div>
      {children ? <p className="section-intro__body">{children}</p> : null}
    </div>
  );
}
