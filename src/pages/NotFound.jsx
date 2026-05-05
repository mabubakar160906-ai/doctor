import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "6rem 1.25rem" }}>
      <h1 style={{ fontSize: "5rem", fontWeight: 800 }}>404</h1>
      <p style={{ color: "var(--muted)", marginTop: "1rem" }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-hero" style={{ marginTop: "2rem" }}>Go home</Link>
    </div>
  );
}
