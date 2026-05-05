import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Toast from "../components/Toast.jsx";

const roles = ["Admin", "Staff/Provider", "Customer"];

function rolePath(role) {
  if (role === "Admin") return "/admin";
  if (role === "Staff/Provider") return "/staff";
  return "/patient";
}

export default function Register() {
  const navigate = useNavigate();
  const { registerUser, loginUser } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Customer" });
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const registered = registerUser(form);
    if (!registered.ok) {
      setToast(registered.message);
      return;
    }
    loginUser({ email: form.email, password: form.password });
    setToast("Account created.");
    navigate(rolePath(form.role));
  };

  return (
    <div className="container-app auth-wrap">
      <div className="auth-card">
        <span className="section-eyebrow">Create account</span>
        <h1>Register with Medixora</h1>
        <p>Choose your role and start using role-based actions.</p>

        <form className="auth-form" onSubmit={onSubmit}>
          <div className="field">
            <label>Full name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
            />
          </div>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label>Password</label>
            <div className="input-with-action">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 6 characters"
              />
              <button
                type="button"
                className="input-action"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <div className="field">
            <label>User role</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-hero" style={{ justifyContent: "center" }}>
            Register
          </button>
        </form>

        <div className="auth-footnote">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
