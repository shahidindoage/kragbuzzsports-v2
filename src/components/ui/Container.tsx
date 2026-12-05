import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export default function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("site-container", className)} {...rest} />;
}
