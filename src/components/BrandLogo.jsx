import { Link } from "react-router-dom";

function BrandLogo({ to = "/", theme = "light", className = "" }) {
  return (
    <Link to={to} className={`brand-logo brand-logo--${theme} ${className}`.trim()}>
      <span className="brand-logo__icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img">
          <defs>
            <linearGradient id="egytour-brand-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f2ba63" />
              <stop offset="55%" stopColor="#d08939" />
              <stop offset="100%" stopColor="#0f3d33" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#egytour-brand-gradient)" />
          <circle cx="43" cy="21" r="6" fill="#fff4da" />
          <path
            d="M14 38C20 29 29 26 38 27C30 30 24 35 21 43H14V38Z"
            fill="rgba(255,255,255,0.92)"
          />
          <path
            d="M17 44C24 37 33 35 46 37C37 39 29 43 24 50H17V44Z"
            fill="#ffffff"
          />
          <path
            d="M24 21C24 21 29 18 35 18C31 20 28 24 27 29"
            fill="none"
            stroke="#fff4da"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="brand-logo__text">
        <span className="brand-logo__name">EgyTour</span>
        <span className="brand-logo__tagline">See Egypt beautifully.</span>
      </span>
    </Link>
  );
}

export default BrandLogo;
