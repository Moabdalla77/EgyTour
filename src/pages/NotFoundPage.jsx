import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";

function NotFoundPage() {
  return (
    <div className="container page-stack page-section">
      <EmptyState
        title="Page not found"
        description="The page you're looking for is not available right now. You can continue exploring Egypt from the home page."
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
