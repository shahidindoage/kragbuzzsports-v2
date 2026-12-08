import { Route, Routes } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import AboutKragbuzzSportsPage from "./pages/AboutKragbuzzSportsPage";
import AnjuGuptaPage from "./pages/AnjuGuptaPage";
import ArStampingsPage from "./pages/ArStampingsPage";
import AboutPage from "./pages/AboutPage";
import BagPage from "./pages/BagPage";
import ContactPage from "./pages/ContactPage";
import CorporateMerchandisePage from "./pages/CorporateMerchandisePage";
import FoundationForChildrenPage from "./pages/FoundationForChildrenPage";
import HomePage from "./pages/HomePage";
import InfrastructurePage from "./pages/InfrastructurePage";
import KbCommunicationsPage from "./pages/KbCommunicationsPage";
import KragCapsPage from "./pages/KragCapsPage";
import KragbuzzRetailPage from "./pages/KragbuzzRetailPage";
import KragfitPage from "./pages/KragfitPage";
import MediaPage from "./pages/MediaPage";
import NewsEventsPage from "./pages/NewsEventsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductCategoryPage from "./pages/ProductCategoryPage";
import ProductsPage from "./pages/ProductsPage";
import SportsManagementPage from "./pages/SportsManagementPage";
import TeamPage from "./pages/TeamPage";
import TipTopPage from "./pages/TipTopPage";
import VideoPage from "./pages/VideoPage";
import WhatWeDoPage from "./pages/WhatWeDoPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="anju-guptas-art-and-craft-studio"
          element={<AnjuGuptaPage />}
        />
        <Route path="a-r-stampings" element={<ArStampingsPage />} />
        <Route path="bag" element={<BagPage />} />
        <Route path="about-kragbuzz" element={<AboutPage />} />
        <Route path="about-kragbuzz-sports" element={<AboutKragbuzzSportsPage />} />
        <Route path="contact-us" element={<ContactPage />} />
        <Route
          path="corporate-merchandise"
          element={<CorporateMerchandisePage />}
        />
        <Route path="foundation-for-children" element={<FoundationForChildrenPage />} />
        <Route path="infrastructure" element={<InfrastructurePage />} />
        <Route path="kb-communications" element={<KbCommunicationsPage />} />
        <Route path="kragbuzz-retail" element={<KragbuzzRetailPage />} />
        <Route path="kragcaps" element={<KragCapsPage />} />
        <Route path="kragfit" element={<KragfitPage />} />
        <Route path="media" element={<MediaPage />} />
        <Route path="news-events" element={<NewsEventsPage />} />
        <Route path="product-category" element={<ProductCategoryPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="sports-management" element={<SportsManagementPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="tip-top-paint-brushes" element={<TipTopPage />} />
        <Route path="video" element={<VideoPage />} />
        <Route path="what-we-do" element={<WhatWeDoPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
