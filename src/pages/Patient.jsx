import { format } from "date-fns";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Patient() {
  const { currentUser, bookings, cancelBooking } = useApp();

  const myBookings = bookings.filter((b) => b.customerId === currentUser?.id);

  return (
    <div className="container-app role-wrap">
      <div className="role-head">
        <span className="section-eyebrow">Patient Panel</span>
        <h1>Your bookings</h1>
      </div>

      <section className="role-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}>
          <h2>My appointments</h2>
          <Link to="/book" className="btn-hero">Book new appointment</Link>
        </div>

        <div className="table-wrap" style={{ marginTop: "1rem" }}>
          <table className="role-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Date & slot</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.length === 0 && (
                <tr>
                  <td colSpan={4}>No bookings found yet.</td>
                </tr>
              )}
              {myBookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.serviceTitle}</td>
                  <td>{format(new Date(b.date), "EEE, dd MMM yyyy")} · {b.slot}</td>
                  <td><span className={`status-badge ${b.status}`}>{b.status}</span></td>
                  <td>
                    <button
                      className="btn-cancel table-btn"
                      disabled={b.status === "cancelled"}
                      onClick={() => cancelBooking(b.id, true)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
