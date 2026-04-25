import { createContext, useDeferredValue, useEffect, useState } from "react";
import { getAll } from "../services/api";
import { normalizeCatalog } from "../utils/catalog";
import { filterCatalog } from "../utils/filters";

const initialFilters = {
  search: "",
  location: "",
  category: ""
};

export const PlacesContext = createContext(null);

export function PlacesProvider({ children }) {
  const [places, setPlaces] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const deferredSearch = useDeferredValue(filters.search);
  const catalog = normalizeCatalog({ places, restaurants, hotels });
  const filteredItems = filterCatalog(catalog, {
    ...filters,
    search: deferredSearch
  });
  const featuredItems = catalog.filter((item) => item.featured).slice(0, 6);
  const locations = [...new Set(catalog.map((item) => item.location))].sort();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [placesResponse, restaurantsResponse, hotelsResponse] = await Promise.all([
        getAll("places"),
        getAll("restaurants"),
        getAll("hotels")
      ]);

      setPlaces(placesResponse);
      setRestaurants(restaurantsResponse);
      setHotels(hotelsResponse);
    } catch (loadError) {
      setError(loadError.message || "Unable to load places right now.");
    } finally {
      setLoading(false);
    }
  }

  function updateFilters(nextFilters) {
    setFilters((current) => ({ ...current, ...nextFilters }));
  }

  function resetFilters() {
    setFilters(initialFilters);
  }

  function getItemById(id) {
    return catalog.find((item) => item.id === id);
  }

  return (
    <PlacesContext.Provider
      value={{
        places,
        restaurants,
        hotels,
        catalog,
        filteredItems,
        featuredItems,
        filters,
        locations,
        loading,
        error,
        loadData,
        updateFilters,
        resetFilters,
        getItemById
      }}
    >
      {children}
    </PlacesContext.Provider>
  );
}
