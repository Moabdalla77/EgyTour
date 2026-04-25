import { createContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";

const FAVORITES_STORAGE_KEY = "egytour.favorites";

export const FavoritesContext = createContext(null);

function getStorageKey(user) {
  return `${FAVORITES_STORAGE_KEY}:${user.email}`;
}

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    if (!user) {
      setFavoriteIds([]);
      return;
    }

    setFavoriteIds(readStorage(getStorageKey(user), []));
  }, [user]);

  useEffect(() => {
    if (!user) {
      return;
    }

    writeStorage(getStorageKey(user), favoriteIds);
  }, [favoriteIds, user]);

  function toggleFavorite(item) {
    if (!user) {
      return {
        success: false,
        requiresAuth: true,
        message: "Log in to save favorites."
      };
    }

    const added = !favoriteIds.includes(item.id);
    setFavoriteIds((current) => {
      if (current.includes(item.id)) {
        return current.filter((id) => id !== item.id);
      }

      return [...current, item.id];
    });

    return {
      success: true,
      added,
      message: added ? `${item.name} added to favorites.` : `${item.name} removed from favorites.`
    };
  }

  function clearFavorites() {
    if (!user) {
      return;
    }

    setFavoriteIds([]);
    removeStorage(getStorageKey(user));
  }

  function isFavorite(id) {
    return favoriteIds.includes(id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        favoritesCount: favoriteIds.length,
        toggleFavorite,
        clearFavorites,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
