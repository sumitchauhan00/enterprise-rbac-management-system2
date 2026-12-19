import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { apiRequest, getSession, saveSession } from "../services/api";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getSession()?.token) router.replace("/");
  }, [router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = result?.data;
      if (!data?.token) throw new Error("The server did not return an access token.");

      saveSession({
        token: data.token,
        refreshToken: data.refreshToken,
        user: data.user,
      });
      router.replace("/");
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-promo">
        <Link href="/" className="brand-lockup auth-brand">
          <span className="brand-mark">E</span>
          <span><strong>Enterprise</strong><small>ACCESS CONTROL</small></span>
        </Link>
        <div className="auth-promo-content">
          <div className="eyebrow eyebrow-light">SECURE WORKSPACE</div>
          <h1>One place to manage access with confidence.</h1>
          <p>Bring users, roles, permissions, and your product operations together.</p>
          <div className="auth-feature-list">
            <span><i>✓</i> Centralized user management</span>
            <span><i>✓</i> Flexible role-based access</span>
            <span><i>✓</i> Clear control over every permission</span>
          </div>
        </div>
        <span className="auth-promo-footer">ENTERPRISE RBAC · SECURE BY DESIGN</span>
        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="eyebrow">WELCOME BACK</div>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">Enter your credentials to continue to the workspace.</p>

          {error && <div className="alert alert-error" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label className="form-field">
              <span>Email address</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
              />
            </label>
            <label className="form-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
            </label>
            <div className="auth-form-meta">
              <span>Protected sign in</span>
              <Link href="/forgot-password">Forgot password?</Link>
            </div>
            <button type="submit" className="button button-primary auth-submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="auth-divider"><span>NEW TO THE WORKSPACE?</span></div>
          <p className="auth-switch">Create an account <Link href="/register">Register here</Link></p>
          <Link className="auth-home-link" href="/">← Back to overview</Link>
        </div>
      </section>
    </main>
  );
}
