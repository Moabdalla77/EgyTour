import ItemCard from "./ItemCard";

function ItemGrid({ items, isFavorite, onToggleFavorite }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          isFavorite={isFavorite(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default ItemGrid;
