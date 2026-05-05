import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Toast from "../components/Toast.jsx";

function rolePath(role) {
  if (role === "Admin") return "/admin";
  if (role === "Staff/Provider") return "/staff";
  return "/patient";
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser } = useApp();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const result = loginUser(form);
    if (!result.ok) {
      setToast(result.message);
      return;
    }
    setToast("Login successful.");
    const fallback = rolePath(result.user.role);
    const nextPath = location.state?.from || fallback;
    navigate(nextPath);
  };

  return (
    <div className="container-app auth-wrap">
      <div className="auth-card">
        <span className="section-eyebrow">Welcome back</span>
        <h1>Login to your account</h1>
        <p>Use your registered email and password to continue.</p>

        <form className="auth-form" onSubmit={onSubmit}>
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
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter password"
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
          <button type="submit" className="btn-hero" style={{ justifyContent: "center" }}>
            Login
          </button>
        </form>

        <div className="auth-footnote">
          New user? <Link to="/register">Create an account</Link>
        </div>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
