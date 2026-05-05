import { Link } from "react-router-dom";
import {
  Heart, Brain, Baby, Eye, Bone, Stethoscope,
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const iconByName = {
  Cardiology: Heart,
  Neurology: Brain,
  Pediatrics: Baby,
  Ophthalmology: Eye,
  Orthopedics: Bone,
  "General Medicine": Stethoscope,
};

export default function Services() {
  const { services } = useApp();

  return (
    <div className="container-app">
      <div className="page-hero">
        <div className="max">
          <span className="section-eyebrow">Services</span>
          <h1>Medical specialties under one roof</h1>
          <p>From everyday checkups to advanced procedures — discover the full range of services delivered by certified specialists.</p>
        </div>
      </div>
      <div className="cards" style={{ marginTop: "2rem", paddingBottom: "4rem" }}>
        {services.map((s) => {
          const Icon = iconByName[s.title] || Stethoscope;
          return (
          <div key={s.id} className="service-card">
            <span className="icon-tile-lg"><Icon size={24} /></span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <div className="service-meta"><span>{s.duration} min</span><span className={`status-badge ${s.status}`}>{s.status}</span></div>
            <Link to="/book" className="btn-soft" style={{ width: "100%", marginTop: "1rem", justifyContent: "center" }}>
              Book now
            </Link>
          </div>
        )})}
      </div>
    </div>
  );
}
