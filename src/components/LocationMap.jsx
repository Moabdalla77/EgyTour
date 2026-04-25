function LocationMap({ coordinates, name }) {
  if (!coordinates) {
    return null;
  }

  const bounds = [
    coordinates.lng - 0.18,
    coordinates.lat - 0.09,
    coordinates.lng + 0.18,
    coordinates.lat + 0.09
  ].join("%2C");

  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${coordinates.lat}%2C${coordinates.lng}`;
  const mapLink = `https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}`;

  return (
    <section className="map-card">
      <div className="section-header">
        <div>
          <span className="eyebrow">Map view</span>
          <h2>See where {name} is located</h2>
        </div>
        <a href={mapLink} target="_blank" rel="noreferrer" className="text-link">
          Open in Google Maps
        </a>
      </div>

      <iframe
        title={`${name} map`}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}

export default LocationMap;
