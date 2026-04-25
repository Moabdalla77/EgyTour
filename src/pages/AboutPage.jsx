import { usePlaces } from "../hooks/usePlaces";

const testimonials = [
  {
    name: "Alysha Myers",
    location: "Miami, USA",
    image: "/images/person1.jpg",
    quote: "The new EgyTour experience feels much more trustworthy because I can actually search, filter, and save places."
  },
  {
    name: "James Fisher",
    location: "New York, USA",
    image: "/images/person2.jpg",
    quote: "I used to bounce between static pages. Now the app feels like a real product with clear detail pages and better decisions."
  },
  {
    name: "Jacob Webb",
    location: "Athens, Greece",
    image: "/images/person3.jpg",
    quote: "The saved favorites and map view made trip planning around Luxor and Aswan far easier."
  }
];

function AboutPage() {
  const { places, restaurants, hotels } = usePlaces();

  return (
    <div className="container page-stack page-section">
      <section className="about-hero">
        <div>
          <span className="eyebrow">About the refactor</span>
          <h1>From static tourism template to scalable React application.</h1>
          <p>
            The project now uses structured collections, reusable providers, route-driven pages,
            and dynamic filtering so it can grow into a production product instead of staying a
            one-off UI showcase.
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
          <h2>Architecture improvements</h2>
          <p>Centralized API service, feature-focused folders, custom hooks, and Context API state.</p>
        </article>
        <article className="about-card">
          <h2>User experience upgrades</h2>
          <p>Loading states, error handling, responsive layouts, feedback banners, protected routes, and map context.</p>
        </article>
        <article className="about-card">
          <h2>Future-ready foundation</h2>
          <p>json-server endpoints, reusable components, and normalized content make backend migration much easier later.</p>
        </article>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="eyebrow">Traveler feedback</span>
            <h2>Why the refactor matters</h2>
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
