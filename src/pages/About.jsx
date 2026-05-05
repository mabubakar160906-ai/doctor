import { ShieldCheck, HeartHandshake, Award, Users } from "lucide-react";
import heroImg from "../assets/hero-doctor.jpg";

export default function About() {
  return (
    <div>
      <section className="hero">
        <div className="container-app hero-grid">
          <div>
            <span className="section-eyebrow">About us</span>
            <h1 style={{ marginTop: ".5rem" }}>Care built around <span className="text-gradient">people</span></h1>
            <p className="lead" style={{ marginTop: "1.2rem" }}>
              Since 2005, MediCare Hospital has combined modern medicine with a personal touch —
              treating patients like family and helping them live healthier, longer lives.
            </p>
          </div>
          <div className="hero-image"><img src={heroImg} alt="Hospital interior" /></div>
        </div>
      </section>

      <section className="section">
        <div className="container-app cards-4">
          {[
            { I: HeartHandshake, t: "Patient-first", d: "Every decision starts with what's best for you." },
            { I: ShieldCheck, t: "Safe & accredited", d: "JCI-aligned protocols across every department." },
            { I: Award, t: "Award-winning", d: "Recognised for excellence in patient outcomes." },
            { I: Users, t: "Expert team", d: "120+ specialists across 30+ disciplines." },
          ].map((x) => (
            <div key={x.t} className="service-card">
              <span className="icon-tile-lg"><x.I size={24} /></span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-app" style={{ display: "grid", gap: "2.5rem", gridTemplateColumns: "1fr" }}>
          <div style={{ display: "grid", gap: "2.5rem", gridTemplateColumns: window.innerWidth >= 992 ? "1fr 1fr" : "1fr" }}>
            <div>
              <h2>Our mission</h2>
              <p style={{ color: "var(--muted)", marginTop: "1rem" }}>
                To make exceptional healthcare accessible, transparent and human. We invest in technology
                not to replace the doctor-patient bond, but to strengthen it.
              </p>
            </div>
            <div>
              <h2>Our vision</h2>
              <p style={{ color: "var(--muted)", marginTop: "1rem" }}>
                A future where booking great care is as simple as messaging a friend — and where every
                patient leaves feeling truly heard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
