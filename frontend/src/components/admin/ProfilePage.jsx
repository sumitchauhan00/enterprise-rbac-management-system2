import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { apiRequest, clearSession, getUploadUrl } from "../../services/api";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ username: "", firstName: "", lastName: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/profile")
      .then((result) => {
        if (!active) return;
        const user = result?.data;
        setProfile(user);
        setForm({
          username: user?.username || "",
          firstName: user?.firstName || "",
          lastName: user?.lastName || "",
        });
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load your profile.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const result = await apiRequest("/updateprofile", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setProfile(result?.data);
      setNotice("Profile updated.");
    } catch (requestError) {
      setError(requestError.message || "Unable to update your profile.");
    } finally {
      setSaving(false);
    }
  };

  const uploadPicture = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const data = new FormData();
    data.append("profilePicture", file);
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const result = await apiRequest("/profile-picture", {
        method: "PUT",
        body: data,
      });
      setProfile(result?.data);
      setNotice("Profile picture updated.");
    } catch (requestError) {
      setError(requestError.message || "Unable to upload your picture.");
    } finally {
      setSaving(false);
      event.target.value = "";
    }
  };

  const deleteAccount = async () => {
    if (!window.confirm("Delete your account? You will be signed out immediately.")) return;
    setSaving(true);
    setError("");
    try {
      await apiRequest("/delete-myaccount", { method: "DELETE" });
      clearSession();
      router.replace("/login");
    } catch (requestError) {
      setError(requestError.message || "Unable to delete your account.");
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="panel-state"><span className="loading-mark" /> Loading profile…</div>;
  }

  const name = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || profile?.username || "Your account";

  return (
    <section className="content-stack">
      <div className="section-heading">
        <div>
          <div className="eyebrow">ACCOUNT</div>
          <h1>My profile</h1>
          <p>Update your personal details and account picture.</p>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="profile-grid">
        <section className="panel profile-card">
          <div className="profile-avatar-wrap">
            {profile?.profilePicture ? (
              <span
                className="profile-avatar profile-avatar-photo"
                role="img"
                aria-label="Profile picture"
                style={{ backgroundImage: `url("${getUploadUrl(profile.profilePicture)}")` }}
              />
            ) : (
              <span className="profile-avatar profile-avatar-fallback">{name.slice(0, 1).toUpperCase()}</span>
            )}
            <label className="picture-upload">
              <input type="file" accept="image/png,image/jpeg" onChange={uploadPicture} disabled={saving} />
              <span aria-hidden="true">＋</span>
              <span className="sr-only">Upload profile picture</span>
            </label>
          </div>
          <h2>{name}</h2>
          <p>{profile?.email || ""}</p>
          <span className="role-pill">{profile?.roleId?.name || profile?.roleCode || "Account"}</span>
          <div className="profile-meta">
            <span>Member since</span>
            <strong>{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "—"}</strong>
          </div>
          <div className="profile-meta">
            <span>Account status</span>
            <strong className="profile-status"><i /> Active</strong>
          </div>
        </section>

        <section className="panel profile-edit-panel">
          <div className="panel-heading">
            <div>
              <h2>Personal information</h2>
              <p>Your email address is managed by your administrator.</p>
            </div>
          </div>
          <form onSubmit={saveProfile}>
            <div className="form-grid">
              <label className="form-field">
                <span>Username</span>
                <input required minLength="3" maxLength="20" value={form.username} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} />
              </label>
              <label className="form-field">
                <span>Email</span>
                <input value={profile?.email || ""} disabled />
              </label>
              <label className="form-field">
                <span>First name</span>
                <input required minLength="3" maxLength="20" value={form.firstName} onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))} />
              </label>
              <label className="form-field">
                <span>Last name</span>
                <input required minLength="3" maxLength="20" value={form.lastName} onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))} />
              </label>
              <label className="form-field">
                <span>Phone number</span>
                <input value={profile?.phoneNumber || ""} disabled />
              </label>
              <label className="form-field">
                <span>Assigned role</span>
                <input value={profile?.roleId?.name || profile?.roleCode || ""} disabled />
              </label>
            </div>
            <div className="form-actions">
              <button className="button button-primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save profile"}</button>
            </div>
          </form>

          <div className="danger-zone">
            <div>
              <h3>Delete account</h3>
              <p>This disables your account and signs you out.</p>
            </div>
            <button className="button button-danger" onClick={deleteAccount} disabled={saving}>Delete account</button>
          </div>
        </section>
      </div>
    </section>
  );
}
