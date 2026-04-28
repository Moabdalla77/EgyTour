import BrandLogo from "./BrandLogo";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <BrandLogo theme="dark" className="site-footer__brand" />
          <p>
            Discover Egypt through unforgettable landmarks, trusted stays, and memorable dining experiences from Cairo to Aswan.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <p>Find ancient wonders, coastal escapes, city hotels, and local restaurants matched to the kind of trip you want.</p>
        </div>

        <div>
          <h4>Plan your trip</h4>
          <p>Save favorite places, compare destinations, and build a smoother Egypt itinerary with one clear guide.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
