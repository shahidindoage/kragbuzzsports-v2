import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import ArticleCard, { type Article } from "./ArticleCard";
import MoreTile from "./MoreTile";
import "./ArticleGrid.css";

type ArticleGridProps<T extends Article> = {
  articles: T[];
  /** Wording of the link that opens each article. */
  cta: string;
  /** Short label above each title. */
  label?: (article: T) => ReactNode;
  /** When set, only this many cards show at first and the rest arrive behind a "more" tile. */
  collapsedCount?: number;
  /** Cards added by each press on the "more" tile. */
  step?: number;
  /** What the hidden cards are called in the "more" tile, for example "articles". */
  moreLabel?: string;
};

/**
 * Cards in rows of three. With `collapsedCount`, a "more" tile adds `step` cards at a time
 * and stays until the last cards are shown.
 */
export default function ArticleGrid<T extends Article>({
  articles,
  cta,
  label,
  collapsedCount,
  step = 9,
  moreLabel = "articles",
}: ArticleGridProps<T>) {
  const [revealed, setRevealed] = useState(collapsedCount);
  const shown = Math.min(revealed ?? articles.length, articles.length);
  const nextBatch = Math.min(step, articles.length - shown);

  return (
    <ul className={cn("article-grid", nextBatch > 0 && "article-grid--collapsed")}>
      {articles.slice(0, shown).map((article, index) => (
        <ArticleCard key={index} article={article} label={label?.(article)} cta={cta} />
      ))}

      {nextBatch > 0 ? (
        <li className="article-grid__more">
          <MoreTile className="more-tile--fill" onClick={() => setRevealed(shown + step)}>
            View {nextBatch} more {moreLabel}
          </MoreTile>
        </li>
      ) : null}
    </ul>
  );
}
