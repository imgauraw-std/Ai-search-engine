import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

export default function Signup({ onLogin, onSuccess }) {
  const { signup, login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setError("Please enter a name with at least 2 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter.");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least one number.");
      return;
    }

    setLoading(true);

    try {
      await signup({
        name: cleanName,
        email: cleanEmail,
        password,
      });

      await login({
        email: cleanEmail,
        password,
      });

      onSuccess();
    } catch (err) {
      setError(err.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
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
              <span>YOUR JOURNEY STARTS HERE</span>
            </div>

            <h1>
              A universe of
              <br />
              <span>ideas awaits.</span>
            </h1>

            <p>
              Discover a smarter way to search, learn and connect ideas. Your
              personal intelligence workspace begins here.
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
              <span className="auth-eyebrow">GET STARTED</span>
              <h2>Create your account</h2>
              <p>Build your own space for discovery.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="signup-name">Full name</label>
                <input
                  id="signup-name"
                  className="text-input"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  minLength={2}
                  maxLength={60}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-email">Email address</label>
                <input
                  id="signup-email"
                  className="text-input"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-password">Password</label>

                <div className="auth-password-wrap">
                  <input
                    id="signup-password"
                    className="text-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    minLength={8}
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

                <span className="auth-hint">
                  At least 8 characters, including uppercase, lowercase and a
                  number.
                </span>
              </div>

              {error && <div className="error-box">{error}</div>}

              <button className="auth-submit" type="submit" disabled={loading}>
                <span>
                  {loading ? "Creating account..." : "Create account"}
                </span>
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-divider">
              <span>ALREADY A MEMBER?</span>
            </div>

            <p className="auth-switch">
              Already have an account?
              <button type="button" onClick={onLogin}>
                Sign in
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
