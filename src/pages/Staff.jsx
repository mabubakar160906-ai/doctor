import { useMemo, useState } from "react";
import { format } from "date-fns";
import { useApp } from "../context/AppContext.jsx";

const allSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const statuses = ["pending", "approved", "completed", "cancelled"];

export default function Staff() {
  const { currentUser, availability, setStaffAvailability, removeAvailability, bookings, updateBookingStatus } = useApp();
  const [form, setForm] = useState({ day: "Mon", slot: "09:00" });

  const myAvailability = useMemo(
    () => availability.filter((a) => a.staffId === currentUser?.id),
    [availability, currentUser],
  );

  const myBookings = useMemo(
    () => bookings.filter((b) => b.assignedStaffId === currentUser?.id),
    [bookings, currentUser],
  );

  const addAvailability = (e) => {
    e.preventDefault();
    setStaffAvailability(currentUser.id, form.day, form.slot);
  };

  return (
    <div className="container-app role-wrap">
      <div className="role-head">
        <span className="section-eyebrow">Staff Panel</span>
        <h1>Availability and assigned bookings</h1>
      </div>

      <div className="role-grid">
        <section className="role-card">
          <h2>Set available slots</h2>
          <form className="slot-form" onSubmit={addAvailability}>
            <div className="field">
              <label>Day</label>
              <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
                {days.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Time slot</label>
              <select value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })}>
                {allSlots.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button className="btn-hero" type="submit">Add slot</button>
          </form>

          <div className="chip-list" style={{ marginTop: "1rem" }}>
            {myAvailability.map((a) => (
              <span key={a.id} className="slot-chip">
                {a.day} · {a.slot}
                <button className="chip-remove" onClick={() => removeAvailability(a.id)}>x</button>
              </span>
            ))}
          </div>
        </section>

        <section className="role-card">
          <h2>Assigned bookings</h2>
          <div className="table-wrap">
            <table className="role-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Service</th>
                  <th>Date & slot</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {myBookings.length === 0 && (
                  <tr>
                    <td colSpan={4}>No assigned bookings yet.</td>
                  </tr>
                )}
                {myBookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.customerName}</td>
                    <td>{b.serviceTitle}</td>
                    <td>{format(new Date(b.date), "EEE, dd MMM yyyy")} · {b.slot}</td>
                    <td>
                      <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value)}>
                        {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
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
