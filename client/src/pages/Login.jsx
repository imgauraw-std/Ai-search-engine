import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

export default function Login({ onSignup, onSuccess }) {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Please enter both email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      await login({
        email: cleanEmail,
        password,
      });

      onSuccess();
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    if (error) setError("");
  };

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-showcase">
          <div className="auth-brand">
            <Logo size={34} />
          </div>

          <div className="showcase-content">
            <div className="showcase-badge">
              <Sparkles size={14} />
              <span>THE FUTURE OF SEARCH</span>
            </div>

            <h1>
              Explore beyond
              <br />
              <span>the ordinary.</span>
            </h1>

            <p>
              One intelligent space for discovering knowledge, understanding
              ideas and exploring what's possible.
            </p>

            <div className="showcase-visual">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit-core">
                <Sparkles size={34} />
              </div>
              <div className="orbit-dot dot-one" />
              <div className="orbit-dot dot-two" />
              <div className="orbit-dot dot-three" />
            </div>
          </div>

          <div className="showcase-footer">
            <span>Think deeper. Discover more.</span>
            <span>© 2026 Nexora</span>
          </div>
        </section>

        <section className="auth-panel">
          <div className="auth-mobile-brand">
            <Logo size={30} />
          </div>

          <div className="auth-form-container">
            <div className="auth-heading">
              <span className="auth-eyebrow">WELCOME BACK</span>
              <h2>Sign in to Nexora</h2>
              <p>Your next discovery starts here.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="login-email">Email address</label>

                <input
                  id="login-email"
                  className="text-input"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError();
                  }}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>

                <div className="auth-password-wrap">
                  <input
                    id="login-password"
                    className="text-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError();
                    }}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="error-box" role="alert">
                  {error}
                </div>
              )}

              <button className="auth-submit" type="submit" disabled={loading}>
                <span>{loading ? "Signing in..." : "Sign in"}</span>
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-divider">
              <span>NEW TO NEXORA?</span>
            </div>

            <p className="auth-switch">
              Don't have an account?
              <button type="button" onClick={onSignup}>
                Create account
              </button>
            </p>
          </div>

          <div className="auth-panel-footer">
            Your space for intelligent discovery.
          </div>
        </section>
      </div>
    </div>
  );
}
