import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import NavLink from "./NavLink";
import "./ArticleCard.css";

export type Article = {
  title: string;
  text: string;
  /** Address of the published article. */
  href: string;
  image: string;
};

type ArticleCardProps = {
  article: Article;
  /** Short label above the title, for example the month. */
  label?: ReactNode;
  /** Wording of the link that opens the article. */
  cta: string;
};

/** Press or news card: photo, label, title, the first lines of the text and a link to the article. */
export default function ArticleCard({ article, label, cta }: ArticleCardProps) {
  return (
    <li className="article-card">
      <div className="article-card__media">
        <img src={article.image} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="article-card__body">
        {label ? <p className="article-card__label">{label}</p> : null}
        <h3 className="article-card__title">
          <NavLink href={article.href}>{article.title}</NavLink>
        </h3>
        <p className="article-card__text">{article.text}</p>
        <NavLink className="editorial-link article-card__link" href={article.href}>
          {cta} <ArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>
    </li>
  );
}
