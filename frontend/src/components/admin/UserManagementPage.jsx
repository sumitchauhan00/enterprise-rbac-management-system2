import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

const emptyCreateForm = { username: "", email: "", password: "", roleId: "" };

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [restoreCandidate, setRestoreCandidate] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");

    const query = new URLSearchParams({ page: String(page), limit: "10" });
    if (search) query.set("search", search);

    try {
      const result = await apiRequest(`/users?${query.toString()}`);
      const data = result?.data || {};
      setUsers(Array.isArray(data.users) ? data.users : []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (requestError) {
      setError(requestError.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  const loadRoles = useCallback(async () => {
    try {
      const result = await apiRequest("/v1/roles");
      const roleList = Array.isArray(result?.data) ? result.data : [];
      setRoles(roleList.filter((role) => role?.audit?.isDeleted !== true));
    } catch (requestError) {
      setError((current) =>
        current
          ? `${current} Role options could not be loaded: ${requestError.message}`
          : `Role options could not be loaded: ${requestError.message}`
      );
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  const openCreate = () => {
    setError("");
    setForm({ ...emptyCreateForm });
    setModal({ mode: "create" });
  };

  const openEdit = (user) => {
    setError("");
    setForm({
      username: user.username || "",
      email: user.email || "",
      firstName: user.firstName || "",
      lastName: user.lastName || "",
    });
    setModal({ mode: "edit", user });
  };

  const openRoleChange = (user) => {
    setError("");
    setForm({ roleCode: user.roleId?.roleCode || user.roleCode || "" });
    setModal({ mode: "role", user });
  };

  const saveUser = async (event) => {
    event.preventDefault();
    if (!modal) return;
    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (modal.mode === "role") {
        await apiRequest(`/users/${modal.user._id}/assign-role`, {
          method: "PATCH",
          body: JSON.stringify({ roleCode: form.roleCode }),
        });
        setNotice("Role assignment updated.");
      } else {
        const isEditing = modal.mode === "edit";
        const url = isEditing ? `/users/${modal.user._id}` : "/users";
        const payload = { ...form };
        if (isEditing) {
          if (!payload.firstName?.trim()) delete payload.firstName;
          if (!payload.lastName?.trim()) delete payload.lastName;
        }
        await apiRequest(url, {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify(payload),
        });
        setNotice(isEditing ? "User details updated." : "User created successfully.");
      }

      setModal(null);
      await loadUsers();
    } catch (requestError) {
      setError(requestError.message || "Unable to save user.");
    } finally {
      setSaving(false);
    }
  };

  const performUserAction = async (user, action) => {
    const label = `${user.firstName || ""} ${user.lastName || user.username || ""}`.trim();
    if (action === "delete" && !window.confirm(`Delete ${label || user.email}?`)) return;

    setError("");
    setNotice("");
    try {
      const result = await apiRequest(`/users/${user._id}${action === "delete" ? "" : `/${action}`}`, {
        method: action === "delete" ? "DELETE" : "PATCH",
      });

      if (action === "delete") {
        setRestoreCandidate(result?.data || user);
        setNotice("User deleted. You can restore the last deleted user from this page.");
      } else {
        setNotice(`User ${action === "activate" ? "activated" : "deactivated"}.`);
      }
      await loadUsers();
    } catch (requestError) {
      setError(requestError.message || `Unable to ${action} user.`);
    }
  };

  const restoreLastUser = async () => {
    if (!restoreCandidate?._id) return;
    setError("");
    setNotice("");
    try {
      await apiRequest(`/users/${restoreCandidate._id}/restore`, { method: "PATCH" });
      setRestoreCandidate(null);
      setNotice("User restored successfully.");
      await loadUsers();
    } catch (requestError) {
      setError(requestError.message || "Unable to restore user.");
    }
  };

  const applySearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  return (
    <section className="content-stack">
      <div className="section-heading">
        <div>
          <div className="eyebrow">IDENTITY & ACCESS</div>
          <h1>User management</h1>
          <p>Manage accounts, status, and role assignments.</p>
        </div>
        <button className="button button-primary" onClick={openCreate}>
          <span aria-hidden="true">＋</span> Add user
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {notice && (
        <div className="alert alert-success" role="status">
          <span>{notice}</span>
          {restoreCandidate && (
            <button className="text-button" onClick={restoreLastUser}>Restore user</button>
          )}
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <div>
            <strong>{pagination.total || 0}</strong>
            <span className="toolbar-muted"> accounts</span>
          </div>
          <form className="toolbar-actions" onSubmit={applySearch}>
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search name or email…"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
            </label>
            <button className="button button-secondary button-small" type="submit">Search</button>
            <button className="icon-button" type="button" onClick={loadUsers} aria-label="Refresh users">↻</button>
          </form>
        </div>

        {loading ? (
          <div className="panel-state"><span className="loading-mark" /> Loading users…</div>
        ) : !users.length ? (
          <div className="empty-state compact-empty">
            <span className="empty-icon">◎</span>
            <h3>{search ? "No matching users" : "No users yet"}</h3>
            <p>{search ? "Try another name or email." : "Create the first managed account."}</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="data-table users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th className="actions-heading">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username || "Unnamed user";
                  const active = user.audit?.isActive !== false;
                  return (
                    <tr key={user._id}>
                      <td>
                        <div className="user-cell">
                          <span className="avatar avatar-small">{name.slice(0, 1).toUpperCase()}</span>
                          <span>
                            <strong>{name}</strong>
                            <small>{user.email}</small>
                          </span>
                        </div>
                      </td>
                      <td><span className="role-pill">{user.roleId?.name || user.roleCode || "Unassigned"}</span></td>
                      <td><span className={`status-pill ${active ? "status-active" : "status-inactive"}`}><i />{active ? "Active" : "Inactive"}</span></td>
                      <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</td>
                      <td className="row-actions">
                        <button className="text-button" onClick={() => openEdit(user)}>Edit</button>
                        <button className="text-button" onClick={() => openRoleChange(user)}>Role</button>
                        <button className="text-button" onClick={() => performUserAction(user, active ? "deactivate" : "activate")}>
                          {active ? "Disable" : "Enable"}
                        </button>
                        <button className="text-button text-danger" onClick={() => performUserAction(user, "delete")}>Delete</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="pagination">
          <span>Page {pagination.page || page} of {Math.max(pagination.totalPages || 1, 1)}</span>
          <div>
            <button className="button button-secondary button-small" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button>
            <button className="button button-secondary button-small" disabled={page >= (pagination.totalPages || 1) || loading} onClick={() => setPage((current) => current + 1)}>Next</button>
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setModal(null);
        }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="user-modal-title">
            <div className="modal-header">
              <div>
                <div className="eyebrow">{modal.mode === "create" ? "NEW ACCOUNT" : modal.mode === "role" ? "ACCESS CONTROL" : "ACCOUNT DETAILS"}</div>
                <h2 id="user-modal-title">
                  {modal.mode === "create" ? "Create user" : modal.mode === "role" ? "Assign a role" : "Edit user"}
                </h2>
              </div>
              <button className="icon-button" onClick={() => setModal(null)} disabled={saving} aria-label="Close dialog">×</button>
            </div>
            <form onSubmit={saveUser}>
              <div className="form-grid">
                {modal.mode === "role" ? (
                  <label className="form-field form-field-full">
                    <span>Role</span>
                    <select required value={form.roleCode || ""} onChange={(event) => setForm((current) => ({ ...current, roleCode: event.target.value }))}>
                      <option value="">Choose a role</option>
                      {roles.map((role) => <option key={role._id} value={role.roleCode}>{role.name} · {role.roleCode}</option>)}
                    </select>
                    {!roles.length && <small className="field-note">No roles are available. Create a role first.</small>}
                  </label>
                ) : (
                  <>
                    <label className="form-field">
                      <span>Username <b className="required-mark">*</b></span>
                      <input required minLength="3" maxLength="50" value={form.username || ""} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} />
                    </label>
                    <label className="form-field">
                      <span>Email <b className="required-mark">*</b></span>
                      <input type="email" required value={form.email || ""} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
                    </label>
                    {modal.mode === "create" ? (
                      <>
                        <label className="form-field">
                          <span>Password <b className="required-mark">*</b></span>
                          <input type="password" required minLength="8" value={form.password || ""} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} />
                        </label>
                        <label className="form-field">
                          <span>Role <b className="required-mark">*</b></span>
                          <select required value={form.roleId || ""} onChange={(event) => setForm((current) => ({ ...current, roleId: event.target.value }))}>
                            <option value="">Choose a role</option>
                            {roles.map((role) => <option key={role._id} value={role._id}>{role.name}</option>)}
                          </select>
                        </label>
                      </>
                    ) : (
                      <>
                        <label className="form-field">
                          <span>First name</span>
                          <input value={form.firstName || ""} onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))} />
                        </label>
                        <label className="form-field">
                          <span>Last name</span>
                          <input value={form.lastName || ""} onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))} />
                        </label>
                      </>
                    )}
                  </>
                )}
              </div>
              {error && <div className="alert alert-error modal-error" role="alert">{error}</div>}
              <div className="modal-footer">
                <button className="button button-secondary" type="button" onClick={() => setModal(null)} disabled={saving}>Cancel</button>
                <button className="button button-primary" type="submit" disabled={saving || (modal.mode === "role" && !roles.length)}>
                  {saving ? "Saving…" : modal.mode === "create" ? "Create user" : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
