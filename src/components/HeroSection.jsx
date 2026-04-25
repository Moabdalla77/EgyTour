function HeroSection({ title, eyebrow, description, image, actions, children }) {
  return (
    <section className="hero-section">
      <div className="container hero-section__grid">
        <div className="hero-section__content">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {actions ? <div className="hero-section__actions">{actions}</div> : null}
          {children}
        </div>

        <div className="hero-section__visual">
          <img src={image} alt={title} />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
