import { useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import FeedbackBanner from "../components/FeedbackBanner";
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
  const heroHighlights = featuredItems.slice(0, 3);
  const spotlightItem = featuredItems[0];
  const supportingItems = featuredItems.slice(1, 3);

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
      <section className="home-hero">
        <img
          className="home-hero__backdrop"
          src={spotlightItem?.image || "/images/img_bg_1.jpg"}
          alt={spotlightItem?.name || "Egypt travel spotlight"}
        />
        <div className="home-hero__veil" />

        <div className="container home-hero__inner">
          <div className="home-hero__centerpiece">
            <span className="eyebrow">Welcome to EgyTour</span>
            <h1>See Egypt in a more cinematic way, from ancient icons to refined stays.</h1>
            <p>
              Discover landmark experiences, memorable dining, and beautiful places to stay,
              all arranged to help your next Egypt journey feel richer from the very first stop.
            </p>

            <div className="home-hero__actions">
              <a href="#discover" className="button button--primary">
                Start exploring
              </a>
              <Link to="/favorites" className="button button--ghost">
                Saved places
              </Link>
            </div>
          </div>

          <div className="home-hero__panel">
            <article className="home-hero__featured-note">
              <span className="eyebrow">Featured destination</span>
              <h2>{spotlightItem?.name || "Giza Pyramids Complex"}</h2>
              <p>{spotlightItem?.shortDescription || "Egypt's most iconic archaeological wonder."}</p>
            </article>

            <div className="home-hero__highlights">
              <div className="home-hero__highlight">
                <strong>{catalog.length}</strong>
                <span>Curated travel picks</span>
              </div>
              <div className="home-hero__highlight">
                <strong>Giza to Aswan</strong>
                <span>Ideas across Egypt's iconic routes</span>
              </div>
              <div className="home-hero__highlight">
                <strong>Stay. Taste. Explore.</strong>
                <span>Everything you need to shape a smoother trip</span>
              </div>
            </div>

            <div className="home-hero__mini-grid">
              {supportingItems.map((item) => (
                <article key={item.id} className="home-hero__mini-card">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <span>{item.categoryLabel}</span>
                    <strong>{item.name}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <FeedbackBanner tone={feedback.tone} message={feedback.message} />

        <section className="welcome-section">
          <div className="welcome-section__intro">
            <span className="eyebrow">A more elegant way to begin</span>
            <h2>Choose the mood of your Egypt trip first, then follow the places that match it.</h2>
            <p>
              Whether you imagine sunrise over ancient stone, a quiet luxury stay by the Nile, or
              a long meal after a day of exploring, EgyTour helps you move through Egypt with a
              clearer sense of direction and style.
            </p>
          </div>

          <div className="welcome-section__cards">
            {heroHighlights.map((item) => (
              <article key={item.id} className="welcome-section__card">
                <span>{item.categoryLabel}</span>
                <h3>{item.name}</h3>
                <p>{item.shortDescription}</p>
                <strong>{item.location}</strong>
              </article>
            ))}
          </div>
        </section>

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
