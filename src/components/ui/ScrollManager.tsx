import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Keeps the window scroll in step with navigation: a link opens the next page at the top
 * (or at its #hash target), while Back/Forward return a page to where it was left.
 */
export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const currentPage = useRef(location.key);

  // Remember where each page is scrolled to.
  useEffect(() => {
    // The hash is part of the key: in-page anchors change it without notifying the router.
    const savePosition = () => {
      positions.current.set(currentPage.current + window.location.hash, window.scrollY);
    };
    addEventListener("scroll", savePosition, { passive: true });

    return () => removeEventListener("scroll", savePosition);
  }, []);

  useLayoutEffect(() => {
    const isBackOrForward = navigationType === "POP";
    const saved = isBackOrForward
      ? positions.current.get(location.key + location.hash)
      : undefined;
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;

    // On the first load nothing is saved yet, so the browser keeps control (it also handles reloads).
    if (isBackOrForward && saved === undefined && !target) return;

    // From here on this component owns the scroll, so stop the browser from restoring as well.
    window.history.scrollRestoration = "manual";
    currentPage.current = location.key;

    if (saved !== undefined) {
      window.scrollTo({ top: saved, left: 0, behavior: "instant" });
    } else if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [location.key, location.hash, navigationType]);

  return null;
}
