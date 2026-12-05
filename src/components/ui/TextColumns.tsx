import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import "./TextColumns.css";

type TextColumnsProps = {
  /** One entry per column. */
  columns: ReactNode[];
  className?: string;
};

/** Text in equal columns, each separated from the next by a rule. */
export default function TextColumns({ columns, className }: TextColumnsProps) {
  return (
    <div className={cn("text-columns", className)}>
      {columns.map((column, index) => (
        <div className="text-columns__item" key={index}>
          {column}
        </div>
      ))}
    </div>
  );
}
