import { useCallback, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../../services/api";

const resourceDefinitions = {
  roles: {
    title: "Roles",
    singular: "role",
    description: "Define organization roles and their hierarchy.",
    endpoint: "/v1/roles",
    fields: [
      { name: "name", label: "Role name", required: true, placeholder: "e.g. Operations manager" },
      { name: "roleCode", label: "Role code", required: true, placeholder: "e.g. OPERATIONS_MANAGER", uppercase: true },
      { name: "priority", label: "Priority", type: "number", required: true, placeholder: "Higher number = higher authority" },
      { name: "description", label: "Description", type: "textarea", required: true, full: true },
      { name: "isSystem", label: "System role", type: "checkbox" },
    ],
    columns: [
      { key: "name", label: "Role" },
      { key: "roleCode", label: "Code", code: true },
      { key: "priority", label: "Priority" },
      { key: "description", label: "Description" },
    ],
  },
  permissions: {
    title: "Permissions",
    singular: "permission",
    description: "Manage actions that can be assigned to roles.",
    endpoint: "/v1/permissions",
    fields: [
      { name: "name", label: "Permission name", required: true },
      { name: "code", label: "Permission code", required: true, uppercase: true, placeholder: "e.g. VIEW_USER" },
      { name: "module", label: "Module", required: true, placeholder: "e.g. Users" },
      { name: "description", label: "Description", type: "textarea", full: true },
    ],
    columns: [
      { key: "name", label: "Permission" },
      { key: "code", label: "Code", code: true },
      { key: "module", label: "Module" },
      { key: "description", label: "Description" },
    ],
  },
  categories: {
    title: "Categories",
    singular: "category",
    description: "Organize products with parent and child categories.",
    endpoint: "/v1/categories",
    fields: [
      { name: "name", label: "Category name", required: true },
      { name: "parentCategory", label: "Parent category", type: "select", optionSource: "categories", optional: true },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "image", label: "Image URL", type: "url", placeholder: "https://…" },
    ],
    columns: [
      { key: "name", label: "Category" },
      { key: "slug", label: "Slug", code: true },
      { key: "parentCategory", label: "Parent", relation: "categories" },
      { key: "description", label: "Description" },
    ],
  },
  products: {
    title: "Products",
    singular: "product",
    description: "Manage the product catalogue and inventory.",
    endpoint: "/products",
    fields: [
      { name: "name", label: "Product name", required: true },
      { name: "categoryId", label: "Category", type: "select", optionSource: "categories", required: true },
      { name: "price", label: "Price", type: "number", min: 0, step: "0.01", required: true },
      { name: "stock", label: "Stock on hand", type: "number", min: 0, step: "1" },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "images", label: "Product images", type: "file", full: true },
    ],
    columns: [
      { key: "name", label: "Product" },
      { key: "categoryId", label: "Category", relation: "categories" },
      { key: "price", label: "Price" },
      { key: "stock", label: "Stock" },
    ],
  },
};

function relatedId(value) {
  if (!value) return "";
  return typeof value === "object" ? value._id || value.id || "" : value;
}

function displayValue(record, column, categories) {
  const value = record[column.key];
  if (column.relation) {
    const id = relatedId(value || (column.key === "categoryId" ? record.category : null));
    return categories.find((category) => category._id === id)?.name || "—";
  }
  return value === undefined || value === null || value === "" ? "—" : String(value);
}

export default function AdminResourcePage({ section }) {
  const definition = resourceDefinitions[section];
  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  const loadRecords = useCallback(async () => {
    if (!definition) return;
    try {
      const [result, categoryResult] = await Promise.all([
        apiRequest(definition.endpoint),
        section === "products" || section === "categories"
          ? apiRequest("/v1/categories")
          : Promise.resolve(null),
      ]);
      const payload = result?.data;
      const list = Array.isArray(payload)
        ? payload
        : payload?.items || payload?.[section] || [];
      setRecords(list.filter((item) => item?.audit?.isDeleted !== true));
      if (categoryResult?.data) {
        setCategories(
          (Array.isArray(categoryResult.data) ? categoryResult.data : [])
            .filter((item) => item?.audit?.isDeleted !== true)
        );
      }
    } catch (requestError) {
      setError(requestError.message || `Unable to load ${definition.title.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  }, [definition, section]);

  useEffect(() => {
    if (!definition) return;
    let active = true;
    const categoryRequest =
      section === "products" || section === "categories"
        ? apiRequest("/v1/categories")
        : Promise.resolve(null);

    Promise.all([apiRequest(definition.endpoint), categoryRequest])
      .then(([result, categoryResult]) => {
        if (!active) return;
        const payload = result?.data;
        const list = Array.isArray(payload)
          ? payload
          : payload?.items || payload?.[section] || [];
        setRecords(list.filter((item) => item?.audit?.isDeleted !== true));
        if (categoryResult?.data) {
          setCategories(
            (Array.isArray(categoryResult.data) ? categoryResult.data : [])
              .filter((item) => item?.audit?.isDeleted !== true)
          );
        }
        setError("");
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || `Unable to load ${definition.title.toLowerCase()}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [definition, section]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return records;
    return records.filter((record) =>
      definition.columns.some((column) =>
        displayValue(record, column, categories).toLowerCase().includes(query)
      )
    );
  }, [categories, definition, records, search]);

  const openCreate = () => {
    setError("");
    setForm({});
    setModal({ mode: "create", record: null });
  };

  const openEdit = (record) => {
    setError("");
    const initial = {};
    for (const field of definition.fields) {
      if (field.type === "file") {
        initial[field.name] = [];
      } else if (field.type === "checkbox") {
        initial[field.name] = Boolean(record[field.name]);
      } else if (field.name === "categoryId") {
        initial[field.name] = relatedId(record.categoryId || record.category);
      } else {
        initial[field.name] = relatedId(record[field.name]);
      }
    }
    setForm(initial);
    setModal({ mode: "edit", record });
  };

  const closeModal = () => {
    if (!saving) setModal(null);
  };

  const saveRecord = async (event) => {
    event.preventDefault();
    if (!modal) return;

    const payload = { ...form };
    for (const field of definition.fields) {
      if (field.type === "file") {
        delete payload[field.name];
        continue;
      }
      if (field.type === "number" && payload[field.name] !== "") {
        payload[field.name] = Number(payload[field.name]);
      }
      if (!field.required && payload[field.name] === "") delete payload[field.name];
    }

    if (section === "products" && payload.categoryId) {
      payload.category = payload.categoryId;
    }

    let requestBody = JSON.stringify(payload);
    if (section === "products") {
      const body = new FormData();
      Object.entries(payload).forEach(([key, value]) => body.append(key, String(value)));
      (form.images || []).forEach((image) => body.append("images", image));
      requestBody = body;
    }

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const isEditing = modal.mode === "edit";
      await apiRequest(
        isEditing ? `${definition.endpoint}/${modal.record._id}` : definition.endpoint,
        {
          method: isEditing ? "PUT" : "POST",
          body: requestBody,
        }
      );
      setModal(null);
      setNotice(`${definition.singular[0].toUpperCase()}${definition.singular.slice(1)} ${isEditing ? "updated" : "created"} successfully.`);
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message || `Unable to save ${definition.singular}.`);
    } finally {
      setSaving(false);
    }
  };

  const deleteRecord = async (record) => {
    const label = record.name || record.title || record.code || "this record";
    if (!window.confirm(`Delete ${label}? This action is a soft delete.`)) return;
    setError("");
    setNotice("");

    try {
      await apiRequest(`${definition.endpoint}/${record._id}`, { method: "DELETE" });
      setNotice(`${definition.singular[0].toUpperCase()}${definition.singular.slice(1)} deleted.`);
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message || `Unable to delete ${definition.singular}.`);
    }
  };

  if (!definition) {
    return (
      <div className="empty-state">
        <h1>Section not found</h1>
        <p>Choose an available section from the navigation.</p>
      </div>
    );
  }

  return (
    <section className="content-stack">
      <div className="section-heading">
        <div>
          <div className="eyebrow">ADMINISTRATION</div>
          <h1>{definition.title}</h1>
          <p>{definition.description}</p>
        </div>
        <button className="button button-primary" onClick={openCreate}>
          <span aria-hidden="true">＋</span> Add {definition.singular}
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="table-card">
        <div className="table-toolbar">
          <div>
            <strong>{filteredRecords.length}</strong>
            <span className="toolbar-muted"> {filteredRecords.length === 1 ? definition.singular : definition.title.toLowerCase()}</span>
          </div>
          <div className="toolbar-actions">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder={`Search ${definition.title.toLowerCase()}…`}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <button className="icon-button" onClick={() => { setError(""); setLoading(true); loadRecords(); }} aria-label="Refresh list" title="Refresh">
              ↻
            </button>
          </div>
        </div>

        {loading ? (
          <div className="panel-state"><span className="loading-mark" /> Loading {definition.title.toLowerCase()}…</div>
        ) : filteredRecords.length === 0 ? (
          <div className="empty-state compact-empty">
            <span className="empty-icon">◇</span>
            <h3>{search ? "No matching records" : `No ${definition.title.toLowerCase()} yet`}</h3>
            <p>{search ? "Try another search term." : `Create a ${definition.singular} to get started.`}</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  {definition.columns.map((column) => <th key={column.key}>{column.label}</th>)}
                  <th className="actions-heading">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record._id}>
                    {definition.columns.map((column) => (
                      <td key={column.key}>
                        <span className={column.code ? "code-chip" : ""}>
                          {displayValue(record, column, categories)}
                        </span>
                      </td>
                    ))}
                    <td className="row-actions">
                      <button className="text-button" onClick={() => openEdit(record)}>Edit</button>
                      <button className="text-button text-danger" onClick={() => deleteRecord(record)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="resource-modal-title">
            <div className="modal-header">
              <div>
                <div className="eyebrow">{modal.mode === "create" ? "NEW RECORD" : "UPDATE RECORD"}</div>
                <h2 id="resource-modal-title">
                  {modal.mode === "create" ? `Add ${definition.singular}` : `Edit ${definition.singular}`}
                </h2>
              </div>
              <button className="icon-button" onClick={closeModal} aria-label="Close dialog">×</button>
            </div>
            <form onSubmit={saveRecord}>
              <div className="form-grid">
                {definition.fields.map((field) => (
                  <label
                    className={`form-field ${field.full ? "form-field-full" : ""} ${field.type === "checkbox" ? "checkbox-field" : ""}`}
                    key={field.name}
                  >
                    {field.type === "checkbox" ? (
                      <>
                        <input
                          type="checkbox"
                          checked={Boolean(form[field.name])}
                          onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.checked }))}
                        />
                        <span>{field.label}</span>
                      </>
                    ) : (
                      <>
                        <span>{field.label}{field.required && <b className="required-mark"> *</b>}</span>
                        {field.type === "textarea" ? (
                          <textarea
                            rows="3"
                            value={form[field.name] ?? ""}
                            required={field.required}
                            onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                          />
                        ) : field.type === "file" ? (
                          <>
                            <input
                              type="file"
                              accept="image/jpeg,image/png"
                              multiple
                              disabled={modal.mode === "edit"}
                              onChange={(event) => {
                                const files = Array.from(event.target.files || []);
                                if (files.length > 5) {
                                  setError("Choose no more than five images.");
                                  event.target.value = "";
                                  return;
                                }
                                setError("");
                                setForm((current) => ({ ...current, [field.name]: files }));
                              }}
                            />
                            <small className="field-note">
                              {modal.mode === "edit" ? "Product images cannot be changed here." : "Choose up to five images. They are uploaded securely."}
                            </small>
                          </>
                        ) : field.type === "select" ? (
                          <select
                            value={form[field.name] ?? ""}
                            required={field.required}
                            onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                          >
                            <option value="">{field.optional ? "No parent category" : "Choose an option"}</option>
                            {(field.optionSource === "categories" ? categories : []).filter((item) => item._id !== modal.record?._id).map((item) => (
                              <option key={item._id} value={item._id}>{item.name}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type || "text"}
                            min={field.min}
                            step={field.step}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={form[field.name] ?? ""}
                            onChange={(event) => {
                              const value = field.uppercase ? event.target.value.toUpperCase() : event.target.value;
                              setForm((current) => ({ ...current, [field.name]: value }));
                            }}
                          />
                        )}
                      </>
                    )}
                  </label>
                ))}
              </div>
              {error && <div className="alert alert-error modal-error" role="alert">{error}</div>}
              <div className="modal-footer">
                <button className="button button-secondary" type="button" onClick={closeModal} disabled={saving}>Cancel</button>
                <button className="button button-primary" type="submit" disabled={saving}>
                  {saving ? "Saving…" : modal.mode === "create" ? `Create ${definition.singular}` : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
