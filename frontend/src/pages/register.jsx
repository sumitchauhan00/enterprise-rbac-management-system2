import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { apiRequest } from "../services/api";

const initialForm = {
  username: "",
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  role: "CUSTOMER",
  password: "",
};

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    const payload = { ...form };
    if (!payload.phoneNumber) delete payload.phoneNumber;

    try {
      const result = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setNotice(result?.message || "Account created. You can now sign in.");
      setTimeout(() => router.push("/login"), 900);
    } catch (requestError) {
      setError(requestError.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <main className="auth-page auth-page-compact">
      <section className="auth-promo">
        <Link href="/" className="brand-lockup auth-brand">
          <span className="brand-mark">E</span>
          <span><strong>Enterprise</strong><small>ACCESS CONTROL</small></span>
        </Link>
        <div className="auth-promo-content">
          <div className="eyebrow eyebrow-light">YOUR WORKSPACE STARTS HERE</div>
          <h1>Build a more secure way to work.</h1>
          <p>Register an account to access your organization’s workspace.</p>
        </div>
        <span className="auth-promo-footer">ENTERPRISE RBAC · SECURE BY DESIGN</span>
        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />
      </section>

      <section className="auth-form-side auth-form-side-scroll">
        <div className="auth-form-wrap">
          <div className="eyebrow">CREATE ACCOUNT</div>
          <h2>Join the workspace</h2>
          <p className="auth-subtitle">Create your account with a few details.</p>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {notice && <div className="alert alert-success" role="status">{notice}</div>}

          <form onSubmit={submit} className="auth-form">
            <div className="form-grid auth-register-grid">
              <label className="form-field">
                <span>First name</span>
                <input required minLength="3" maxLength="20" value={form.firstName} onChange={(event) => update("firstName", event.target.value)} />
              </label>
              <label className="form-field">
                <span>Last name</span>
                <input required minLength="3" maxLength="20" value={form.lastName} onChange={(event) => update("lastName", event.target.value)} />
              </label>
              <label className="form-field">
                <span>Username</span>
                <input required minLength="3" maxLength="20" pattern="[a-zA-Z0-9_]+" value={form.username} onChange={(event) => update("username", event.target.value)} />
              </label>
              <label className="form-field">
                <span>Account type</span>
                <select value={form.role} onChange={(event) => update("role", event.target.value)}>
                  <option value="CUSTOMER">Customer</option>
                  <option value="VENDOR">Vendor</option>
                </select>
              </label>
              <label className="form-field form-field-full">
                <span>Email address</span>
                <input type="email" autoComplete="email" required value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@company.com" />
              </label>
              <label className="form-field form-field-full">
                <span>Phone number <small className="field-note">(optional, international format)</small></span>
                <input type="tel" pattern="^\+?[1-9]\d{1,14}$" value={form.phoneNumber} onChange={(event) => update("phoneNumber", event.target.value)} placeholder="+14155552671" />
              </label>
              <label className="form-field form-field-full">
                <span>Password</span>
                <input type="password" autoComplete="new-password" required minLength="8" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}" value={form.password} onChange={(event) => update("password", event.target.value)} />
                <small className="field-note">Use 8+ characters with uppercase, lowercase, a number, and a special character.</small>
              </label>
            </div>
            <button type="submit" className="button button-primary auth-submit" disabled={loading}>
              {loading ? "Creating account…" : "Create account"}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
