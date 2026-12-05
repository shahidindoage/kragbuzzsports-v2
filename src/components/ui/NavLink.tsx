import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";

type NavLinkProps = {
  href: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
};

/**
 * Paths inside this site use the router, in-page anchors ("#top") stay plain links
 * and any other link opens in a new tab.
 */
export default function NavLink({ href, className, onClick, children }: NavLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link className={className} to={href} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" onClick={onClick}>
      {children}
    </a>
  );
}
