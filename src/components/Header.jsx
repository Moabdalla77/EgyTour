import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFavorites } from "../hooks/useFavorites";

const navItems = [
  { label: "Explore", to: "/" },
  { label: "Favorites", to: "/favorites" },
  { label: "About", to: "/about" }
];

function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const { favoritesCount } = useFavorites();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-mark">
          <span className="brand-mark__badge">EG</span>
          <span>
            <strong>EgyTour</strong>
            <small>Curated stays, dining, and wonders</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `site-nav__link${isActive ? " is-active" : ""}`}
            >
              {item.label}
              {item.to === "/favorites" && favoritesCount > 0 ? (
                <span className="site-nav__badge">{favoritesCount}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          {isAuthenticated ? (
            <>
              <div className="user-chip">
                <span className="user-chip__label">Signed in</span>
                <strong>{user.name}</strong>
              </div>
              <button type="button" className="button button--ghost" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="button button--primary">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
