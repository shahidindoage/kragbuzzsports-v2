import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "../../lib/cn";
import "./MoreTile.css";

type MoreTileProps = {
  /** Wording under the plus, for example "View 21 more photos". */
  children: ReactNode;
  onClick: () => void;
  /** Extra class: "more-tile--photo" or "more-tile--fill". */
  className?: string;
};

/** White tile with a red plus that reveals the rest of a grid. */
export default function MoreTile({ children, onClick, className }: MoreTileProps) {
  return (
    <button type="button" className={cn("more-tile", className)} onClick={onClick}>
      <Plus aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}
