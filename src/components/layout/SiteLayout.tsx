import { Outlet } from "react-router-dom";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import UtilityBar from "./UtilityBar";

/** Page shell shared by every route: top bar, header, routed content and footer. */
export default function SiteLayout() {
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <UtilityBar />
      <SiteHeader />

      <Outlet />

      <SiteFooter />
    </div>
  );
}
