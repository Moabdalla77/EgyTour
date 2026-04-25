import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FeedbackBanner from "../components/FeedbackBanner";
import ItemGrid from "../components/ItemGrid";
import LoadingState from "../components/LoadingState";
import { useFavorites } from "../hooks/useFavorites";
import { usePlaces } from "../hooks/usePlaces";

function FavoritesPage() {
  const { loading, catalog } = usePlaces();
  const { favoriteIds, isFavorite, toggleFavorite, clearFavorites } = useFavorites();

  if (loading) {
    return <LoadingState label="Loading saved places" />;
  }

  const favoriteItems = catalog.filter((item) => favoriteIds.includes(item.id));

  return (
    <div className="container page-stack page-section">
      <section className="section-header">
        <div>
          <span className="eyebrow">Saved for later</span>
          <h1>Your favorites</h1>
        </div>
        {favoriteItems.length ? (
          <button type="button" className="button button--ghost" onClick={clearFavorites}>
            Clear all
          </button>
        ) : null}
      </section>

      <FeedbackBanner
        tone="info"
        message={favoriteItems.length ? "Favorites are stored in localStorage per signed-in user." : ""}
      />

      {favoriteItems.length ? (
        <ItemGrid items={favoriteItems} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
      ) : (
        <EmptyState
          title="No favorites yet"
          description="Save places from the home page or from a detail page to build a personal Egypt itinerary."
          action={
            <Link to="/" className="button button--primary">
              Explore the catalog
            </Link>
          }
        />
      )}
    </div>
  );
}

export default FavoritesPage;
