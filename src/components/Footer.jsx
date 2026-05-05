import { Link } from "react-router-dom";
import { Stethoscope, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-app footer-grid">
        <div>
          <Link to="/" className="logo">
            <span className="logo-mark"><Stethoscope size={18} /></span>
            Medi<span className="logo-accent">xora</span>
          </Link>
          <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: "1rem" }}>
            Compassionate care, modern medicine. Booking your visit has never been easier.
          </p>
          <div className="socials">
            {[Facebook, Instagram, Twitter].map((I, i) => (
              <a key={i} href="#" aria-label="social"><I size={16} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/book">Book Appointment</Link></li>
          </ul>
        </div>
        <div>
          <h4>Specialties</h4>
          <ul>
            <li>Cardiology</li><li>Pediatrics</li><li>Dermatology</li><li>Neurology</li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li style={{ display: "flex", gap: ".5rem", alignItems: "flex-start" }}>
              <MapPin size={16} style={{ color: "var(--primary)", marginTop: 2 }} /> 14 Health Avenue, City Center
            </li>
            <li style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
              <Phone size={16} style={{ color: "var(--primary)" }} /> +1 (800) 633-4227
            </li>
            <li style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
              <Mail size={16} style={{ color: "var(--primary)" }} /> care@medixora.health
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Medixora Hospital. All rights reserved.</div>
    </footer>
  );
}
