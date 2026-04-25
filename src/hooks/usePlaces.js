import { useContext } from "react";
import { PlacesContext } from "../context/PlacesContext";

export function usePlaces() {
  const context = useContext(PlacesContext);

  if (!context) {
    throw new Error("usePlaces must be used within a PlacesProvider");
  }

  return context;
}
