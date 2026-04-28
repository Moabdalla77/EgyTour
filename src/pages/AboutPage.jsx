import { usePlaces } from "../hooks/usePlaces";

const testimonials = [
  {
    name: "Alysha Myers",
    location: "Miami, USA",
    image: "/images/person1.jpg",
    quote: "EgyTour helped me move from broad ideas to a real Egypt plan with places I genuinely wanted to see."
  },
  {
    name: "James Fisher",
    location: "New York, USA",
    image: "/images/person2.jpg",
    quote: "I loved having iconic landmarks, restaurants, and hotel options gathered in one elegant guide."
  },
  {
    name: "Jacob Webb",
    location: "Athens, Greece",
    image: "/images/person3.jpg",
    quote: "Planning around Luxor and Aswan felt much easier once I could compare stays, dining, and must-see sights together."
  }
];

function AboutPage() {
  const { places, restaurants, hotels } = usePlaces();

  return (
    <div className="container page-stack page-section">
      <section className="about-hero">
        <div>
          <span className="eyebrow">About EgyTour</span>
          <h1>Your guide to unforgettable travel experiences across Egypt.</h1>
          <p>
            EgyTour brings together Egypt's legendary landmarks, trusted hotel stays, and memorable local dining so travelers can explore with more confidence and inspiration.
          </p>
        </div>
        <img src="/images/cover-img-5.jpg" alt="EgyTour team story" />
      </section>

      <section className="stats-grid">
        <article className="fact-card">
          <span>Attractions</span>
          <strong>{places.length}</strong>
        </article>
        <article className="fact-card">
          <span>Restaurants</span>
          <strong>{restaurants.length}</strong>
        </article>
        <article className="fact-card">
          <span>Hotels</span>
          <strong>{hotels.length}</strong>
        </article>
      </section>

      <section className="about-grid">
        <article className="about-card">
          <h2>Historic wonders</h2>
          <p>Explore famous destinations like the Giza Pyramids, Karnak Temple, Abu Simbel, and other essential Egypt experiences.</p>
        </article>
        <article className="about-card">
          <h2>Local flavor</h2>
          <p>Discover restaurants that bring Egyptian hospitality, regional cuisine, and memorable settings into every stop on your trip.</p>
        </article>
        <article className="about-card">
          <h2>Comfortable stays</h2>
          <p>Compare city hotels, Red Sea resorts, and Nile-side escapes that match both short visits and longer journeys.</p>
        </article>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="eyebrow">Traveler feedback</span>
            <h2>Why travelers choose EgyTour</h2>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <img src={testimonial.image} alt={testimonial.name} />
              <p>{testimonial.quote}</p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.location}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
