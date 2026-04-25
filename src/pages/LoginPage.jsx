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
            This lightweight auth flow stores session state in localStorage so saved places
            persist across reloads without adding backend complexity yet.
          </p>
          <div className="auth-page__tips">
            <div>
              <strong>Demo-friendly</strong>
              <span>Any valid email and password with 6+ characters will work.</span>
            </div>
            <div>
              <strong>Protected routes</strong>
              <span>The favorites page requires a signed-in session.</span>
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
