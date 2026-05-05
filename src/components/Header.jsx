import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Stethoscope } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/doctors", label: "Doctors" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { currentUser, logoutUser } = useApp();

  const dashboard = currentUser?.role === "Admin"
    ? { to: "/admin", label: "Admin" }
    : currentUser?.role === "Staff/Provider"
      ? { to: "/staff", label: "Staff" }
      : { to: "/patient", label: "Patient" };

  return (
    <header className="header">
      <div className="container-app header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark"><Stethoscope size={18} /></span>
          Medi<span className="logo-accent">xora</span>
        </Link>

        <nav className="nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to={dashboard.to} className={({ isActive }) => (isActive ? "active" : "")}>{dashboard.label}</NavLink>
        </nav>

        <div className="header-cta">
          <div className="header-auth">
            {!currentUser && <Link to="/login" className="btn-soft btn-nav">Login</Link>}
            {!currentUser && <Link to="/register" className="btn-soft btn-nav">Register</Link>}
          </div>
          {currentUser && <span className="header-user">{currentUser.name}</span>}
          {currentUser && <button className="btn-soft btn-nav" onClick={logoutUser}>Logout</button>}
          <Link to="/book" className="btn-hero">Book Appointment</Link>
        </div>

        <button className="menu-btn" aria-label="menu" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to={dashboard.to} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? "active" : "")}>{dashboard.label}</NavLink>
          {!currentUser && <Link to="/login" onClick={() => setOpen(false)} className="btn-soft" style={{ marginTop: ".35rem", justifyContent: "center" }}>Login</Link>}
          {!currentUser && <Link to="/register" onClick={() => setOpen(false)} className="btn-soft" style={{ justifyContent: "center" }}>Register</Link>}
          {currentUser && <button className="btn-soft" onClick={() => { logoutUser(); setOpen(false); }} style={{ marginTop: ".35rem", justifyContent: "center" }}>Logout</button>}
          <Link to="/book" onClick={() => setOpen(false)} className="btn-hero" style={{ marginTop: ".5rem", justifyContent: "center" }}>
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
