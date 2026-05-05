import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext.jsx";

export default function Admin() {
  const { services, users, bookings, addService, updateService, deleteService } = useApp();
  const [form, setForm] = useState({ title: "", description: "", duration: "30", status: "active" });
  const [editingId, setEditingId] = useState(null);

  const heading = useMemo(() => (editingId ? "Edit service" : "Create service"), [editingId]);
  const customerCount = useMemo(() => users.filter((u) => u.role === "Customer").length, [users]);
  const staffCount = useMemo(() => users.filter((u) => u.role === "Staff/Provider").length, [users]);

  const onSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      duration: Number(form.duration),
      status: form.status,
    };

    if (editingId) {
      updateService(editingId, payload);
      setEditingId(null);
    } else {
      addService(payload);
    }

    setForm({ title: "", description: "", duration: "30", status: "active" });
  };

  const onEdit = (service) => {
    setEditingId(service.id);
    setForm({
      title: service.title,
      description: service.description,
      duration: String(service.duration),
      status: service.status,
    });
  };

  return (
    <div className="container-app role-wrap">
      <div className="role-head">
        <span className="section-eyebrow">Admin Panel</span>
        <h1>Manage hospital services</h1>
      </div>

      <div className="admin-stats-row">
        <div className="admin-stat-card">
          <div className="label">Services</div>
          <div className="value">{services.length}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Customers</div>
          <div className="value">{customerCount}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Staffs</div>
          <div className="value">{staffCount}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Appointments</div>
          <div className="value">{bookings.length}</div>
        </div>
      </div>

      <div className="role-grid">
        <section className="role-card">
          <h2>{heading}</h2>
          <form className="auth-form" onSubmit={onSubmit}>
            <div className="field">
              <label>Title</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Duration (minutes)</label>
              <input
                type="number"
                min={5}
                required
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="active">active</option>
                <option value="inactive">inactive</option>
              </select>
            </div>
            <button type="submit" className="btn-hero" style={{ justifyContent: "center" }}>
              {editingId ? "Update service" : "Create service"}
            </button>
          </form>
        </section>

        <section className="role-card">
          <h2>All services</h2>
          <div className="table-wrap">
            <table className="role-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <strong>{s.title}</strong>
                      <div className="row-sub">{s.description}</div>
                    </td>
                    <td>{s.duration} min</td>
                    <td>
                      <span className={`status-badge ${s.status}`}>{s.status}</span>
                    </td>
                    <td className="cell-actions">
                      <button className="btn-soft table-btn" onClick={() => onEdit(s)}>Edit</button>
                      <button className="btn-cancel table-btn" onClick={() => deleteService(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
