function FavoriteButton({ active, onClick }) {
  return (
    <button
      type="button"
      className={`favorite-button${active ? " is-active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {active ? "Saved" : "Save"}
    </button>
  );
}

export default FavoriteButton;
