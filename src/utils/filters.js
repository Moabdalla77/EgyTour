export function filterCatalog(items, filters) {
  const searchQuery = filters.search.trim().toLowerCase();

  return items.filter((item) => {
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery)
      : true;
    const matchesLocation = filters.location ? item.location === filters.location : true;
    const matchesCategory = filters.category ? item.category === filters.category : true;

    return matchesSearch && matchesLocation && matchesCategory;
  });
}
