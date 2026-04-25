import { startTransition } from "react";

const categories = [
  { label: "All categories", value: "" },
  { label: "Attractions", value: "attraction" },
  { label: "Restaurants", value: "restaurant" },
  { label: "Hotels", value: "hotel" }
];

function SearchFilters({ filters, locations, onChange, onReset }) {
  function handleFieldChange(event) {
    const { name, value } = event.target;
    startTransition(() => {
      onChange({ [name]: value });
    });
  }

  return (
    <section className="filter-panel">
      <div>
        <span className="eyebrow">Search & filter</span>
        <h2>Find the right Egypt experience faster</h2>
      </div>

      <div className="filter-panel__grid">
        <label className="field">
          <span>Search by name</span>
          <input
            type="search"
            name="search"
            value={filters.search}
            onChange={handleFieldChange}
            placeholder="Try Giza, Sofra, or Kempinski"
          />
        </label>

        <label className="field">
          <span>Location</span>
          <select name="location" value={filters.location} onChange={handleFieldChange}>
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Category</span>
          <select name="category" value={filters.category} onChange={handleFieldChange}>
            {categories.map((category) => (
              <option key={category.value || "all"} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </label>

        <button type="button" className="button button--ghost filter-panel__reset" onClick={onReset}>
          Reset filters
        </button>
      </div>
    </section>
  );
}

export default SearchFilters;
