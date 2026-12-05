import { ArrowUpRight } from "lucide-react";
import type { WhatWeDoItem } from "../../data/whatWeDo";
import Button from "../ui/Button";
import BrandSocials from "./BrandSocials";
import "./BrandCard.css";

type BrandCardProps = {
  item: WhatWeDoItem;
  index: number;
  onReadMore: (item: WhatWeDoItem) => void;
};

/** One brand: logo, title, the first lines of its description and its social profiles. */
export default function BrandCard({ item, onReadMore }: BrandCardProps) {
  return (
    <li className="brand-card">
      <div className="brand-card__logo">
        <img src={item.logo} alt={`${item.title} logo`} loading="lazy" decoding="async" />
      </div>

      <div className="brand-card__body">
        {/* <span className="brand-card__index">{String(index + 1).padStart(2, "0")}</span> */}
        <h3 className="brand-card__title">{item.title}</h3>
        <p className="brand-card__text">{item.description}</p>

        <div className="brand-card__footer">
          <BrandSocials socials={item.socials} label={item.title} />
          <Button
            variant="outline"
            size="sm"
            className="brand-card__more"
            onClick={() => onReadMore(item)}
          >
            Read more <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </li>
  );
}
