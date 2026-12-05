import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  useDocumentTitle("Page not found | KragBuzz");

  return (
    <main className="not-found">
      <div className="not-found__inner">
        <h1 className="not-found__code">404</h1>
        <h2 className="not-found__title">Page not found</h2>
        <p className="not-found__text">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="not-found__actions">
          <Link className="not-found__link" to="/">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
