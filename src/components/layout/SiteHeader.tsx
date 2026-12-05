import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import kragbuzzLogo from "../../assets/brand/kragbuzz-logo.png";
import { siteNavigation } from "../../data/site";
import { cn } from "../../lib/cn";
import Button from "../ui/Button";
import Container from "../ui/Container";
import NavLink from "../ui/NavLink";
import "./SiteHeader.css";

/** Sticky header with the logo, main navigation and the mobile menu toggle. */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  /**
   * Set whenever the page changes: the pointer can still be over the group of the link that was
   * just followed, so that drop-down then waits for the pointer to leave before it opens again.
   */
  const [dropdownDismissed, setDropdownDismissed] = useState(false);
  const location = useLocation();

  // Every new page, or new place on the page, starts with the menus closed.
  useEffect(() => {
    setMenuOpen(false);
    setDropdownDismissed(true);
  }, [location.pathname, location.hash]);

  // The pointer crossing a group's edge is what opens its drop-down again.
  const allowDropdown = () => setDropdownDismissed(false);

  /** Followed with a pointer, a link keeps the focus that would hold its drop-down open. */
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    // A click that comes from the keyboard has no click count.
    if (event.detail !== 0) event.currentTarget.blur();
  };

  /** The logo leads to the home page; from the home page itself it only scrolls back to the top. */
  const goHome = (event: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname !== "/") return;
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Link className="site-header__brand" to="/" aria-label="KragBuzz home" onClick={goHome}>
          <img src={kragbuzzLogo} alt="KragBuzz" />
        </Link>

        <nav
          className={cn("site-header__nav", menuOpen && "site-header__nav--open")}
          id="site-navigation"
          aria-label="Main navigation"
        >
          {siteNavigation.map((item) =>
            item.children ? (
              <div
                className={cn("site-nav__group", dropdownDismissed && "site-nav__group--dismissed")}
                key={item.label}
                onMouseEnter={allowDropdown}
                onMouseLeave={allowDropdown}
              >
                <button
                  type="button"
                  className="site-nav__link"
                  aria-haspopup="true"
                  onClick={allowDropdown}
                >
                  {item.label} <ChevronDown aria-hidden="true" />
                </button>
                <div className="site-nav__dropdown">
                  {item.children.map((child) => (
                    <NavLink key={child.href} href={child.href} onClick={handleLinkClick}>
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                className="site-nav__link"
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="site-header__toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </Container>
    </header>
  );
}
