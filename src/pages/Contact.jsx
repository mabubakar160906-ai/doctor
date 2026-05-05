import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Toast from "../components/Toast.jsx";

export default function Contact() {
  const [toast, setToast] = useState(null);
  const onSubmit = (e) => {
    e.preventDefault();
    setToast("Message sent! We'll get back within a few hours.");
    e.target.reset();
  };
  return (
    <div className="container-app">
      <div className="page-hero">
        <div className="max">
          <span className="section-eyebrow">Contact</span>
          <h1>We'd love to hear from you</h1>
          <p>Questions, feedback or scheduling help — our team responds within a few hours.</p>
        </div>
      </div>

      <div className="contact-grid" style={{ paddingBottom: "4rem" }}>
        <div>
          {[
            { I: MapPin, t: "Visit us", d: "14 Health Avenue, City Center" },
            { I: Phone, t: "Call us", d: "+1 (800) 633-4227" },
            { I: Mail, t: "Email", d: "care@medicare.health" },
            { I: Clock, t: "Hours", d: "Mon–Sat 8:00 – 22:00 · Emergency 24/7" },
          ].map((x) => (
            <div key={x.t} className="contact-info-card">
              <span className="ci-icon"><x.I size={18} /></span>
              <div><div className="ci-title">{x.t}</div><div className="ci-sub">{x.d}</div></div>
            </div>
          ))}
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="field"><label>Full name</label><input required placeholder="Jane Doe" /></div>
            <div className="field"><label>Email</label><input type="email" required placeholder="jane@example.com" /></div>
            <div className="field full"><label>Subject</label><input required placeholder="How can we help?" /></div>
            <div className="field full"><label>Message</label><textarea rows={5} required placeholder="Tell us a bit more…" /></div>
          </div>
          <button type="submit" className="btn-hero" style={{ justifyContent: "center" }}>Send message</button>
        </form>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
