import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";

function NotFoundPage() {
  return (
    <div className="container page-stack page-section">
      <EmptyState
        title="Page not found"
        description="The page you're looking for does not exist in the current app routes."
        action={
          <Link to="/" className="button button--primary">
            Return home
          </Link>
        }
      />
    </div>
  );
}

export default NotFoundPage;
