import { useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import FeedbackBanner from "../components/FeedbackBanner";
import HeroSection from "../components/HeroSection";
import ItemGrid from "../components/ItemGrid";
import LoadingState from "../components/LoadingState";
import SearchFilters from "../components/SearchFilters";
import { useFavorites } from "../hooks/useFavorites";
import { usePlaces } from "../hooks/usePlaces";

function HomePage() {
  const [feedback, setFeedback] = useState({ message: "", tone: "info" });
  const {
    featuredItems,
    filteredItems,
    filters,
    loading,
    error,
    locations,
    loadData,
    updateFilters,
    resetFilters,
    catalog
  } = usePlaces();
  const { isFavorite, toggleFavorite } = useFavorites();

  function handleFavorite(item) {
    const result = toggleFavorite(item);
    setFeedback({
      message: result.message,
      tone: result.requiresAuth ? "warning" : "success"
    });
  }

  if (loading) {
    return <LoadingState label="Loading destinations, restaurants, and hotels" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadData} />;
  }

  return (
    <div className="page-stack">
      <HeroSection
        eyebrow="Egypt travel platform"
        title="A scalable discovery experience for places, restaurants, and hotels across Egypt."
        description="EgyTour is now powered by structured data, route-based pages, local persistence, and reusable state so the product can grow beyond a static UI."
        image="/images/img_bg_1.jpg"
        actions={
          <>
            <Link to="/favorites" className="button button--primary">
              View favorites
            </Link>
            <a href="#discover" className="button button--ghost">
              Explore catalog
            </a>
          </>
        }
      >
        <div className="stat-strip">
          <div>
            <strong>{catalog.length}</strong>
            <span>Dynamic listings</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Content types</span>
          </div>
          <div>
            <strong>Local</strong>
            <span>Favorites & auth persistence</span>
          </div>
        </div>
      </HeroSection>

      <div className="container">
        <FeedbackBanner tone={feedback.tone} message={feedback.message} />

        <section className="section-block">
          <div className="section-header">
            <div>
              <span className="eyebrow">Featured picks</span>
              <h2>High-impact destinations and stays</h2>
            </div>
            <p>These curated highlights mirror the old homepage spotlight, but they now come from dynamic collections.</p>
          </div>

          <ItemGrid items={featuredItems} isFavorite={isFavorite} onToggleFavorite={handleFavorite} />
        </section>

        <section id="discover" className="section-block">
          <SearchFilters
            filters={filters}
            locations={locations}
            onChange={updateFilters}
            onReset={resetFilters}
          />
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <span className="eyebrow">Discovery results</span>
              <h2>{filteredItems.length} matching experiences</h2>
            </div>
            <p>Search by name and narrow the catalog by location or category without leaving the page.</p>
          </div>

          {filteredItems.length ? (
            <ItemGrid items={filteredItems} isFavorite={isFavorite} onToggleFavorite={handleFavorite} />
          ) : (
            <EmptyState
              title="No results matched your filters"
              description="Try a broader search, switch the location, or reset the category filter."
              action={
                <button type="button" className="button button--primary" onClick={resetFilters}>
                  Clear filters
                </button>
              }
            />
          )}
        </section>
      </div>
    </div>
  );
}

export default HomePage;
