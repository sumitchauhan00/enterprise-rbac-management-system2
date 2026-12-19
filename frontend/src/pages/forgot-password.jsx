import { useState } from "react";
import Link from "next/link";
import { apiRequest } from "../services/api";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      if (step === 1) {
        const result = await apiRequest("/auth/forgot-password", {
          method: "POST",
          body: JSON.stringify({ email: email.trim() }),
        });
        setNotice(result?.message || "A verification code has been sent to your email.");
        setStep(2);
      } else if (step === 2) {
        await apiRequest("/auth/verify-otp", {
          method: "POST",
          body: JSON.stringify({ email: email.trim(), otp: otp.trim() }),
        });
        setNotice("Email verified. Choose a new password.");
        setStep(3);
      } else {
        if (newPassword !== confirmPassword) {
          throw new Error("The passwords do not match.");
        }
        const result = await apiRequest("/auth/reset-password", {
          method: "POST",
          body: JSON.stringify({
            email: email.trim(),
            newPassword,
            confirmPassword,
          }),
        });
        setNotice(result?.message || "Password reset. You can now sign in.");
      }
    } catch (requestError) {
      setError(requestError.message || "Unable to complete password recovery.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page auth-page-compact">
      <section className="auth-promo">
        <Link href="/" className="brand-lockup auth-brand">
          <span className="brand-mark">E</span>
          <span><strong>Enterprise</strong><small>ACCESS CONTROL</small></span>
        </Link>
        <div className="auth-promo-content">
          <div className="eyebrow eyebrow-light">ACCOUNT RECOVERY</div>
          <h1>A secure path back to your account.</h1>
          <p>Verify your email and reset your password in a few simple steps.</p>
        </div>
        <span className="auth-promo-footer">ENTERPRISE RBAC · SECURE BY DESIGN</span>
        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="eyebrow">PASSWORD HELP · STEP {step} OF 3</div>
          <div className="recovery-steps">
            {[1, 2, 3].map((number) => (
              <span className={step >= number ? "recovery-step recovery-step-active" : "recovery-step"} key={number} />
            ))}
          </div>
          <h2>{step === 1 ? "Reset your password" : step === 2 ? "Verify your email" : "Choose a new password"}</h2>
          <p className="auth-subtitle">
            {step === 1
              ? "We’ll send a one-time code to the email on your account."
              : step === 2
                ? `Enter the 6-digit code sent to ${email}.`
                : "Your new password must be different from your old one."}
          </p>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {notice && <div className="alert alert-success" role="status">{notice}</div>}

          <form onSubmit={submit} className="auth-form">
            {step === 1 && (
              <label className="form-field">
                <span>Email address</span>
                <input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
              </label>
            )}
            {step === 2 && (
              <label className="form-field">
                <span>Verification code</span>
                <input inputMode="numeric" pattern="\d{6}" minLength="6" maxLength="6" required value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" />
              </label>
            )}
            {step === 3 && (
              <>
                <label className="form-field">
                  <span>New password</span>
                  <input type="password" autoComplete="new-password" minLength="6" maxLength="20" required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
                </label>
                <label className="form-field">
                  <span>Confirm new password</span>
                  <input type="password" autoComplete="new-password" minLength="6" maxLength="20" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
                </label>
              </>
            )}
            {step < 3 ? (
              <button type="submit" className="button button-primary auth-submit" disabled={loading}>
                {loading ? "Please wait…" : step === 1 ? "Send verification code" : "Verify code"}
                {!loading && <span aria-hidden="true">→</span>}
              </button>
            ) : (
              <button type="submit" className="button button-primary auth-submit" disabled={loading}>
                {loading ? "Updating password…" : "Reset password"}
                {!loading && <span aria-hidden="true">→</span>}
              </button>
            )}
          </form>

          {step === 3 && notice && <Link className="button button-primary auth-submit recovery-signin" href="/login">Continue to sign in</Link>}
          {step > 1 && step < 3 && <button className="text-button recovery-back" onClick={() => { setStep((current) => current - 1); setError(""); setNotice(""); }}>← Back</button>}
          <p className="auth-switch">Remembered your password? <Link href="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
