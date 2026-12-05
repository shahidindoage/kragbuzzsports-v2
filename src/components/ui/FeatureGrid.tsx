import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import "./FeatureGrid.css";

export type Feature = {
  icon: LucideIcon;
  title: string;
  /** A short text, or richer content such as a list of links. */
  text: ReactNode;
};

type FeatureGridProps = {
  features: Feature[];
};

/** Row of feature cards: a red icon, a title and a short text each. */
export default function FeatureGrid({ features }: FeatureGridProps) {
  return (
    <ul className="feature-grid">
      {features.map(({ icon: Icon, title, text }) => (
        <li className="feature-card" key={title}>
          <span className="feature-card__icon">
            <Icon aria-hidden="true" />
          </span>
          <h3 className="feature-card__title">{title}</h3>
          {/* A text gets a paragraph; richer content gets a plain box, since a paragraph cannot hold lists. */}
          {typeof text === "string" ? (
            <p className="feature-card__text">{text}</p>
          ) : (
            <div className="feature-card__text">{text}</div>
          )}
        </li>
      ))}
    </ul>
  );
}
