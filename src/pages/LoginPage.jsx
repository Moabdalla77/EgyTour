import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import FeedbackBanner from "../components/FeedbackBanner";
import { useAuth } from "../hooks/useAuth";

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [feedback, setFeedback] = useState({ message: "", tone: "info" });

  if (isAuthenticated) {
    return <Navigate to="/favorites" replace />;
  }

  const destination = location.state?.from?.pathname || "/favorites";

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(formData);
    setFeedback({
      message: result.message,
      tone: result.success ? "success" : "warning"
    });

    if (result.success) {
      navigate(destination, { replace: true });
    }
  }

  return (
    <div className="auth-page">
      <div className="container auth-page__grid">
        <section className="auth-page__intro">
          <span className="eyebrow">Simple authentication</span>
          <h1>Sign in to save favorites and personalize your trip planning.</h1>
          <p>
            Keep your must-see landmarks, favorite restaurants, and ideal hotel options together while planning your next Egypt journey.
          </p>
          <div className="auth-page__tips">
            <div>
              <strong>Save your picks</strong>
              <span>Build a personal shortlist for Cairo, Luxor, Aswan, Alexandria, and beyond.</span>
            </div>
            <div>
              <strong>Plan with clarity</strong>
              <span>Return to your saved places anytime and continue shaping your itinerary.</span>
            </div>
          </div>
        </section>

        <section className="auth-card">
          <FeedbackBanner tone={feedback.tone} message={feedback.message} />

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Mahmoud"
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="traveler@egytour.com"
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
              />
            </label>

            <button type="submit" className="button button--primary button--block">
              Log in
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;
