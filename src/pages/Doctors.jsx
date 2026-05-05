import { Link } from "react-router-dom";
import { Star, Calendar } from "lucide-react";
import doc1 from "../assets/doctor-1.jpg";
import doc2 from "../assets/doctor-2.jpg";
import doc3 from "../assets/doctor-3.jpg";
import doc4 from "../assets/doctor-4.jpg";

const doctors = [
  { name: "Dr. James Carter", role: "Cardiologist", service: "Cardiology", img: doc1, rating: 4.9, exp: "15+ yrs" },
  { name: "Dr. Sarah Bennett", role: "Pediatrician", service: "Pediatrics", img: doc2, rating: 4.8, exp: "10+ yrs" },
  { name: "Dr. Aiden Brooks", role: "General Surgeon", service: "General Medicine", img: doc3, rating: 4.9, exp: "12+ yrs" },
  { name: "Dr. Lina Hassan", role: "Dermatologist", service: "General Medicine", img: doc4, rating: 5.0, exp: "8+ yrs" },
  { name: "Dr. Omar Rahman", role: "Neurologist", service: "Neurology", img: doc1, rating: 4.7, exp: "18+ yrs" },
  { name: "Dr. Mia Chen", role: "Ophthalmologist", service: "General Medicine", img: doc2, rating: 4.9, exp: "9+ yrs" },
  { name: "Dr. Noah Patel", role: "Orthopedic Surgeon", service: "Orthopedics", img: doc3, rating: 4.8, exp: "14+ yrs" },
  { name: "Dr. Ava Thompson", role: "ENT Specialist", service: "General Medicine", img: doc4, rating: 4.9, exp: "11+ yrs" },
];

export default function Doctors() {
  return (
    <div className="container-app">
      <div className="page-hero">
        <div className="max">
          <span className="section-eyebrow">Our Team</span>
          <h1>Doctors devoted to your wellbeing</h1>
          <p>Every specialist on our team is board-certified and trained at leading institutions.</p>
        </div>
      </div>
      <div className="cards-4" style={{ marginTop: "2rem", paddingBottom: "4rem" }}>
        {doctors.map((d, i) => (
          <div key={i} className="doctor-card">
            <div className="doctor-img"><img src={d.img} alt={d.name} loading="lazy" /></div>
            <div className="doctor-info">
              <div className="top">
                <h3>{d.name}</h3>
                <span className="rating"><Star size={12} /> {d.rating}</span>
              </div>
              <div className="role">{d.role}</div>
              <div className="exp">{d.exp} experience</div>
              <Link
                to={`/book?doctor=${encodeURIComponent(d.name)}&service=${encodeURIComponent(d.service)}`}
                className="btn-soft"
                style={{ width: "100%", marginTop: ".75rem", justifyContent: "center", padding: ".55rem" }}
              >
                <Calendar size={14} /> Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
