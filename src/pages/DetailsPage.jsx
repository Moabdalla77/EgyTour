import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FeedbackBanner from "../components/FeedbackBanner";
import LoadingState from "../components/LoadingState";
import LocationMap from "../components/LocationMap";
import FavoriteButton from "../components/FavoriteButton";
import { useFavorites } from "../hooks/useFavorites";
import { usePlaces } from "../hooks/usePlaces";
import { formatRating } from "../utils/format";

function DetailsPage() {
  const { id } = useParams();
  const [feedback, setFeedback] = useState({ message: "", tone: "info" });
  const { loading, getItemById } = usePlaces();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) {
    return <LoadingState label="Loading place details" />;
  }

  const item = getItemById(id);

  if (!item) {
    return (
      <div className="container page-stack">
        <EmptyState
          title="This place could not be found"
          description="The item may have been removed or the URL may be incorrect."
          action={
            <Link to="/" className="button button--primary">
              Back to home
            </Link>
          }
        />
      </div>
    );
  }

  function handleFavorite() {
    const result = toggleFavorite(item);
    setFeedback({
      message: result.message,
      tone: result.requiresAuth ? "warning" : "success"
    });
  }

  return (
    <div className="page-stack">
      <section className="detail-hero">
        <img src={item.image} alt={item.name} className="detail-hero__image" />
        <div className="detail-hero__overlay" />
        <div className="container detail-hero__content">
          <span className="eyebrow">{item.categoryLabel}</span>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
          <div className="detail-hero__meta">
            <span>{item.location}</span>
            <span>{formatRating(item.rating)} / 5 rating</span>
            <span>{item.reviews} reviews</span>
          </div>
        </div>
      </section>

      <div className="container page-stack">
        <FeedbackBanner tone={feedback.tone} message={feedback.message} />

        <section className="detail-panel">
          <div className="detail-panel__main">
            <div className="section-header">
              <div>
                <span className="eyebrow">Overview</span>
                <h2>Why travelers save this destination</h2>
              </div>
              <FavoriteButton active={isFavorite(item.id)} onClick={handleFavorite} />
            </div>

            <p className="detail-copy">{item.shortDescription}</p>

            <div className="fact-grid">
              {item.detailFacts.map((fact) => (
                <article key={fact.label} className="fact-card">
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </article>
              ))}
            </div>

            <div className="detail-section">
              <h3>Highlights</h3>
              <div className="tag-cloud">
                {item.highlights.map((highlight) => (
                  <span key={highlight} className="tag">
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {item.amenities?.length ? (
              <div className="detail-section">
                <h3>Amenities</h3>
                <div className="tag-cloud">
                  {item.amenities.map((amenity) => (
                    <span key={amenity} className="tag">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="gallery-grid">
              {item.gallery.map((image) => (
                <img key={image} src={image} alt={`${item.name} gallery view`} />
              ))}
            </div>
          </div>

          <aside className="detail-panel__aside">
            <div className="sidebar-card">
              <h3>Good to know</h3>
              <p>{item.primaryMeta}</p>
              <p>{item.secondaryMeta}</p>
              <Link to="/favorites" className="button button--primary button--block">
                Go to favorites
              </Link>
            </div>

            <div className="sidebar-card">
              <h3>Search tags</h3>
              <div className="tag-cloud">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <LocationMap coordinates={item.coordinates} name={item.name} />
      </div>
    </div>
  );
}

export default DetailsPage;
