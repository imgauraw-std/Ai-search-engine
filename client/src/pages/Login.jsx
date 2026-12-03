import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo, { SeekMark } from "../components/Logo";

export default function Login({ onSignup, onSuccess, theme, onToggleTheme }) {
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
            <Logo size={30} withTagline />
          </div>

          <div className="showcase-content">
            <div className="showcase-badge">
              <span>SEEK WITH US</span>
            </div>

            <h1>
              Seek clarity.
              <br />
              <span>Find what matters.</span>
            </h1>

            <p>
              A minimal workspace for searching the web, studying concepts, and
              reading your documents without the noise.
            </p>

            <div className="showcase-visual" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit-core">
                <SeekMark size={32} />
              </div>
            </div>
          </div>

          <div className="showcase-footer">
            <span>Seek with us</span>
            <span>© 2026 Seek</span>
          </div>
        </section>

        <section className="auth-panel">
          {onToggleTheme && (
            <button
              type="button"
              className="auth-theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
          <div className="auth-mobile-brand">
            <Logo size={28} withTagline />
          </div>

          <div className="auth-form-container">
            <div className="auth-heading">
              <span className="auth-eyebrow">WELCOME BACK</span>
              <h2>Sign in to Seek</h2>
              <p>Continue where you left off.</p>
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
              <span>NEW TO SEEK?</span>
            </div>

            <p className="auth-switch">
              Don't have an account?
              <button type="button" onClick={onSignup}>
                Create account
              </button>
            </p>
          </div>

          <div className="auth-panel-footer">
            Seek with us.
          </div>
        </section>
      </div>
    </div>
  );
}
