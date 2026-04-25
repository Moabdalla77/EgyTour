import { memo } from "react";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import { formatRating } from "../utils/format";

const ItemCard = memo(function ItemCard({ item, isFavorite, onToggleFavorite }) {
  return (
    <article className="place-card">
      <div className="place-card__media">
        <img src={item.image} alt={item.name} />
        <span className="place-card__category">{item.categoryLabel}</span>
      </div>

      <div className="place-card__body">
        <div className="place-card__topline">
          <div>
            <p className="place-card__location">{item.location}</p>
            <h3>{item.name}</h3>
          </div>
          <FavoriteButton active={isFavorite} onClick={() => onToggleFavorite(item)} />
        </div>

        <p className="place-card__description">{item.shortDescription}</p>

        <div className="place-card__meta">
          <span>{item.primaryMeta}</span>
          <span>{item.secondaryMeta}</span>
          <span>
            {formatRating(item.rating)} / 5 ({item.reviews})
          </span>
        </div>

        <Link to={`/place/${item.id}`} className="text-link">
          View details
        </Link>
      </div>
    </article>
  );
});

export default ItemCard;
