import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

export default function AccessMatrix() {
  const [matrixData, setMatrixData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyCell, setBusyCell] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadMatrix = useCallback(async () => {
    try {
      const result = await apiRequest("/v1/role-permissions/matrix");
      setMatrixData(result?.data);
    } catch (requestError) {
      setError(requestError.message || "Unable to load the access matrix.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest("/v1/role-permissions/matrix")
      .then((result) => {
        if (active) setMatrixData(result?.data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load the access matrix.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateAssignment = async (role, permission, assigned) => {
    const key = `${role._id}-${permission._id}`;
    setBusyCell(key);
    setError("");
    setNotice("");

    try {
      await apiRequest("/v1/role-permissions/matrix", {
        method: "PATCH",
        body: JSON.stringify({
          roleId: role._id,
          permissionId: permission._id,
          assigned,
        }),
      });

      setMatrixData((current) => {
        if (!current) return current;
        const permissionIndex = current.permissions.findIndex(
          (item) => item._id === permission._id
        );
        const roleIndex = current.roles.findIndex((item) => item._id === role._id);
        const matrix = current.matrix.map((row) => [...row]);
        matrix[permissionIndex][roleIndex] = assigned;
        return { ...current, matrix };
      });
      setNotice(`Permission ${assigned ? "granted" : "revoked"}.`);
    } catch (requestError) {
      setError(requestError.message || "Could not update this assignment.");
    } finally {
      setBusyCell("");
    }
  };

  if (loading) {
    return <div className="panel-state"><span className="loading-mark" /> Loading access rules…</div>;
  }

  if (error && !matrixData) {
    return (
      <div className="panel-state panel-error">
        <strong>Access matrix unavailable</strong>
        <p>{error}</p>
        <button className="button button-secondary" onClick={loadMatrix}>Try again</button>
      </div>
    );
  }

  const roles = matrixData?.roles || [];
  const permissions = matrixData?.permissions || [];
  const matrix = matrixData?.matrix || [];

  return (
    <section className="content-stack">
      <div className="section-heading">
        <div>
          <div className="eyebrow">AUTHORIZATION</div>
          <h1>Access matrix</h1>
          <p>Review and adjust permissions granted to each role.</p>
        </div>
        <button className="button button-secondary" onClick={() => { setError(""); setLoading(true); loadMatrix(); }}>Refresh matrix</button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="matrix-summary">
        <span><strong>{roles.length}</strong> roles</span>
        <span><strong>{permissions.length}</strong> permissions</span>
        <span className="matrix-hint">Changes take effect immediately.</span>
      </div>

      {!roles.length || !permissions.length ? (
        <div className="empty-state">
          <span className="empty-icon">▦</span>
          <h3>No access rules to display</h3>
          <p>Create at least one role and permission to build the matrix.</p>
        </div>
      ) : (
        <div className="table-card matrix-card">
          <div className="matrix-scroll">
            <table className="data-table matrix-table">
              <thead>
                <tr>
                  <th className="matrix-permission-column">Permission</th>
                  {roles.map((role) => (
                    <th key={role._id} className="matrix-role-column">
                      <span>{role.name || role.roleCode}</span>
                      <small>{role.roleCode}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {permissions.map((permission, permissionIndex) => (
                  <tr key={permission._id}>
                    <td>
                      <strong>{permission.name || permission.code}</strong>
                      <small className="table-secondary">{permission.code}</small>
                    </td>
                    {roles.map((role, roleIndex) => {
                      const assigned = Boolean(matrix[permissionIndex]?.[roleIndex]);
                      const key = `${role._id}-${permission._id}`;
                      return (
                        <td key={role._id} className="matrix-cell">
                          <label className="switch" title={`${assigned ? "Revoke" : "Grant"} ${permission.code} ${assigned ? "from" : "to"} ${role.roleCode}`}>
                            <input
                              type="checkbox"
                              checked={assigned}
                              disabled={busyCell === key}
                              onChange={(event) =>
                                updateAssignment(role, permission, event.target.checked)
                              }
                              aria-label={`${permission.code} for ${role.roleCode}`}
                            />
                            <span className="switch-track" />
                          </label>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
