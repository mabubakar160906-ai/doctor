import { Link } from "react-router-dom";
import {
  Heart, Brain, Baby, Eye, Bone, Stethoscope, Activity, Pill,
  CalendarCheck, Clock, ShieldCheck, Award, Users, ArrowRight, Star, Sparkles,
} from "lucide-react";
import heroImg from "../assets/hero-doctor.jpg";
import doc1 from "../assets/doctor-1.jpg";
import doc2 from "../assets/doctor-2.jpg";
import doc3 from "../assets/doctor-3.jpg";
import doc4 from "../assets/doctor-4.jpg";

const services = [
  { icon: Heart, name: "Cardiology", desc: "Comprehensive heart and vascular care." },
  { icon: Brain, name: "Neurology", desc: "Advanced brain & nervous system care." },
  { icon: Baby, name: "Pediatrics", desc: "Gentle care for infants and children." },
  { icon: Eye, name: "Ophthalmology", desc: "Vision exams and eye surgeries." },
  { icon: Bone, name: "Orthopedics", desc: "Bone, joint and sports medicine." },
  { icon: Stethoscope, name: "General Medicine", desc: "Primary care for the whole family." },
];

const doctors = [
  { name: "Dr. James Carter", role: "Cardiologist", img: doc1, rating: 4.9 },
  { name: "Dr. Sarah Bennett", role: "Pediatrician", img: doc2, rating: 4.8 },
  { name: "Dr. Aiden Brooks", role: "Surgeon", img: doc3, rating: 4.9 },
  { name: "Dr. Lina Hassan", role: "Dermatologist", img: doc4, rating: 5.0 },
];

const stats = [
  { v: "120+", l: "Specialist Doctors" },
  { v: "25K+", l: "Happy Patients" },
  { v: "30+", l: "Departments" },
  { v: "24/7", l: "Emergency Care" },
];

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container-app hero-grid">
          <div>
            <span className="eyebrow"><Sparkles size={14} /> Trusted by 25,000+ patients</span>
            <h1>Your health, <span className="text-gradient">expertly cared for.</span></h1>
            <p className="lead">
              Book appointments with leading specialists, manage your visits and access modern,
              compassionate care — all from one place.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn-hero">Book Appointment <ArrowRight size={16} /></Link>
              <Link to="/services" className="btn-soft">Explore Services</Link>
            </div>
            <div className="hero-trust">
              {[{ I: ShieldCheck, t: "Verified Doctors" }, { I: Clock, t: "Same-day slots" }, { I: Award, t: "Award-winning" }].map((x, i) => (
                <div key={i} className="trust-item"><x.I size={20} /><span>{x.t}</span></div>
              ))}
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-image">
              <img src={heroImg} alt="Friendly doctor at MediCare Hospital" />
            </div>
            <div className="float-card left">
              <div className="row">
                <span className="icon-tile success"><CalendarCheck size={18} /></span>
                <div><div className="label">Next available</div><div className="value">Today, 4:30 PM</div></div>
              </div>
            </div>
            <div className="float-card right">
              <div className="row">
                <span className="icon-tile primary"><Users size={18} /></span>
                <div><div className="label">Patients today</div><div className="value">+342 visits</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container-app stats-grid">
          {stats.map((s) => (
            <div key={s.l} className="stat"><div className="num">{s.v}</div><div className="lbl">{s.l}</div></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-app">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">What we offer</span>
              <h2>Specialised care across every department</h2>
            </div>
            <Link to="/services" className="btn-ghost">View all services <ArrowRight size={16} /></Link>
          </div>
          <div className="cards">
            {services.map((s) => (
              <div key={s.name} className="service-card">
                <span className="icon-tile-lg"><s.icon size={24} /></span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <Link to="/book" className="btn-ghost">Book now <ArrowRight size={14} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-app">
          <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 3rem" }}>
            <span className="section-eyebrow">How it works</span>
            <h2 style={{ marginTop: ".35rem" }}>Three simple steps to care</h2>
          </div>
          <div className="cards">
            {[
              { I: Activity, t: "Choose a service", d: "Pick the specialty that fits your needs." },
              { I: CalendarCheck, t: "Pick your slot", d: "See real-time availability and confirm instantly." },
              { I: Pill, t: "Visit & recover", d: "Get expert care and follow-up reminders." },
            ].map((s, i) => (
              <div key={s.t} className="step-card">
                <span className="step-num">{i + 1}</span>
                <s.I size={28} />
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-app">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Meet the team</span>
              <h2>Doctors who truly listen</h2>
            </div>
            <Link to="/doctors" className="btn-ghost">All doctors <ArrowRight size={16} /></Link>
          </div>
          <div className="cards-4">
            {doctors.map((d) => (
              <div key={d.name} className="doctor-card">
                <div className="doctor-img"><img src={d.img} alt={d.name} loading="lazy" /></div>
                <div className="doctor-info">
                  <div className="top">
                    <h3>{d.name}</h3>
                    <span className="rating"><Star size={12} /> {d.rating}</span>
                  </div>
                  <div className="role">{d.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-app" style={{ paddingBottom: "5rem" }}>
        <div className="cta-banner">
          <div className="cta-inner">
            <div style={{ maxWidth: 560 }}>
              <h3>Ready to book your visit?</h3>
              <p>Choose a doctor, pick a time slot and confirm in less than a minute.</p>
            </div>
            <Link to="/book" className="btn-on-primary">Book Appointment <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
