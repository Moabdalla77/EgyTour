const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function formatUsd(value) {
  return currencyFormatter.format(value);
}

export function formatCategory(category) {
  if (category === "attraction") {
    return "Attraction";
  }

  if (category === "restaurant") {
    return "Restaurant";
  }

  if (category === "hotel") {
    return "Hotel";
  }

  return category;
}

export function formatRating(value) {
  return value.toFixed(1);
}
