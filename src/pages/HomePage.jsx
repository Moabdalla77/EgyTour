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
        title="Discover the best of Egypt through iconic places, standout restaurants, and comfortable stays."
        description="From the pyramids of Giza to Nile-side dining in Aswan, EgyTour helps you explore the country's most memorable travel experiences in one place."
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
            <span>Handpicked stops</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Travel categories</span>
          </div>
          <div>
            <strong>Easy</strong>
            <span>Trip planning</span>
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
            <p>Start with a few of the places travelers return to again and again across Egypt.</p>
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
            <p>Browse attractions, restaurants, and hotels that fit your destination and travel style.</p>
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
