import { formatCategory, formatUsd } from "./format";

function normalizeAttraction(place) {
  return {
    ...place,
    collection: "places",
    categoryLabel: formatCategory(place.category),
    primaryMeta: `${formatUsd(place.ticketPrice)} ticket`,
    secondaryMeta: place.duration,
    detailFacts: [
      { label: "Typical visit", value: place.duration },
      { label: "Best time", value: place.bestTime },
      { label: "Ticket", value: formatUsd(place.ticketPrice) }
    ]
  };
}

function normalizeRestaurant(place) {
  return {
    ...place,
    collection: "restaurants",
    categoryLabel: formatCategory(place.category),
    primaryMeta: place.cuisine,
    secondaryMeta: place.priceRange,
    detailFacts: [
      { label: "Cuisine", value: place.cuisine },
      { label: "Price range", value: place.priceRange },
      { label: "Ideal for", value: "Lunch, dinner, and local food discovery" }
    ]
  };
}

function normalizeHotel(place) {
  return {
    ...place,
    collection: "hotels",
    categoryLabel: formatCategory(place.category),
    primaryMeta: `${formatUsd(place.nightlyRate)} / night`,
    secondaryMeta: `${place.stars}-star stay`,
    detailFacts: [
      { label: "Nightly rate", value: formatUsd(place.nightlyRate) },
      { label: "Class", value: `${place.stars}-star hotel` },
      { label: "Best for", value: "City breaks, tours, and extended stays" }
    ]
  };
}

export function normalizeCatalog({ places, restaurants, hotels }) {
  return [
    ...places.map(normalizeAttraction),
    ...restaurants.map(normalizeRestaurant),
    ...hotels.map(normalizeHotel)
  ].sort((left, right) => {
    if (left.featured === right.featured) {
      return right.rating - left.rating;
    }

    return left.featured ? -1 : 1;
  });
}
