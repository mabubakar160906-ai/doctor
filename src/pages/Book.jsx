import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { format, addDays, isSameDay } from "date-fns";
import { CalendarCheck, Clock, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import Toast from "../components/Toast.jsx";
import { useApp } from "../context/AppContext.jsx";

const allSlots = ["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","16:30"];

export default function Book() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currentUser, activeServices, availability, bookings, createBooking, cancelBooking } = useApp();
  const selectedDoctor = searchParams.get("doctor");
  const selectedServiceName = searchParams.get("service");
  const serviceFromDoctor = useMemo(
    () => activeServices.find((s) => s.title.toLowerCase() === (selectedServiceName || "").toLowerCase()) || null,
    [activeServices, selectedServiceName],
  );
  const isDoctorSpecific = Boolean(selectedDoctor && selectedServiceName && serviceFromDoctor);
  const [step, setStep] = useState(1);
  const [service, setService] = useState(serviceFromDoctor);
  const [date, setDate] = useState(addDays(new Date(), 1));
  const [slot, setSlot] = useState(null);
  const [bookedAppointment, setBookedAppointment] = useState(null);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState(null);

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(new Date(), i)), []);
  const dayName = format(date, "EEE");

  const slotsByStaff = useMemo(
    () => availability.filter((a) => a.day === dayName).map((a) => a.slot),
    [availability, dayName],
  );

  const taken = useMemo(
    () => bookings
      .filter((b) => b.date === format(date, "yyyy-MM-dd") && b.status !== "cancelled")
      .map((b) => b.slot),
    [bookings, date],
  );

  const shownSlots = slotsByStaff.length > 0 ? allSlots.filter((s) => slotsByStaff.includes(s)) : allSlots;

  const selectedService = service || serviceFromDoctor;
  const canNext = (step === 1 && selectedService) || (step === 2 && slot) || step === 3;

  const handleCancelAppointment = () => {
    if (!bookedAppointment) return;
    cancelBooking(bookedAppointment.id, true);
    setBookedAppointment(null);
    setDone(false);
    setStep(1);
    setService(serviceFromDoctor);
    setSlot(null);
    setDate(addDays(new Date(), 1));
    setToast("Appointment canceled.");
  };

  if (!currentUser || currentUser.role !== "Customer") {
    return (
      <div className="booking-wrap">
        <div className="booking-card" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Customer account required</h2>
          <p style={{ color: "var(--muted)", marginTop: ".75rem" }}>
            Appointment booking is available for customers. Please login or create a customer account.
          </p>
          <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", gap: ".75rem", flexWrap: "wrap" }}>
            <button className="btn-hero" onClick={() => navigate("/login")}>Login</button>
            <button className="btn-soft" onClick={() => navigate("/register")}>Register</button>
          </div>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="success-screen">
        <div className="success-icon"><CheckCircle2 size={32} /></div>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginTop: "1.5rem" }}>Appointment confirmed!</h1>
        <p style={{ color: "var(--muted)", marginTop: ".75rem" }}>
          Your <strong style={{ color: "var(--text)" }}>{bookedAppointment?.serviceTitle}</strong> appointment is booked for{" "}
          <strong style={{ color: "var(--text)" }}>{bookedAppointment ? format(bookedAppointment.date, "EEE, dd MMM") : ""}</strong> at{" "}
          <strong style={{ color: "var(--text)" }}>{bookedAppointment?.slot}</strong>. A confirmation has been sent to your email.
        </p>
        <div style={{ marginTop: "2rem", display: "flex", justifyContent: "center", gap: ".75rem", flexWrap: "wrap" }}>
          <Link to="/" className="btn-hero">Back to home</Link>
          <button className="btn-soft" onClick={() => { setDone(false); setStep(1); setService(serviceFromDoctor); setSlot(null); }}>
            Book another
          </button>
          {bookedAppointment && (
            <button className="btn-cancel" onClick={handleCancelAppointment}>
              Cancel appointment
            </button>
          )}
        </div>

        {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      </div>
    );
  }

  return (
    <div className="booking-wrap">
      <div style={{ textAlign: "center" }}>
        <span className="section-eyebrow">Book appointment</span>
        <h1 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, marginTop: ".5rem" }}>
          Three easy steps to your visit
        </h1>
      </div>

      <ol className="stepper">
        {["Service", "Date & time", "Your details"].map((label, i) => {
          const n = i + 1;
          const active = step === n, complete = step > n;
          return (
            <li key={label}>
              <span className={`step-circle ${active ? "active" : ""} ${complete ? "done" : ""}`}>
                {complete ? <CheckCircle2 size={16} /> : n}
              </span>
              <span className={`stepper-label ${active || complete ? "active" : ""}`}>{label}</span>
              {n < 3 && <span className="stepper-line" />}
            </li>
          );
        })}
      </ol>

      <div className="booking-card">
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
              {isDoctorSpecific ? "Service selected" : "Choose a service"}
            </h2>
            <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".25rem" }}>
              {isDoctorSpecific
                ? `Booking with ${selectedDoctor}.`
                : "Pick the specialty you'd like to consult."}
            </p>
            <div className="choice-grid">
              {isDoctorSpecific ? (
                <button type="button" className="choice active" style={{ cursor: "default" }}>
                  {serviceFromDoctor?.title}
                </button>
              ) : (
                activeServices.map((s) => (
                  <button key={s.id} className={`choice ${service?.id === s.id ? "active" : ""}`} onClick={() => setService(s)}>
                    {s.title}
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Pick a date & time</h2>
            <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".25rem" }}>
              Showing real-time availability for <strong style={{ color: "var(--text)" }}>{service?.title}</strong>.
            </p>
            <div className="day-grid">
              {days.map((d) => {
                const active = isSameDay(d, date);
                return (
                  <button key={d.toISOString()} className={`day ${active ? "active" : ""}`}
                    onClick={() => { setDate(d); setSlot(null); }}>
                    <div className="dow">{format(d, "EEE")}</div>
                    <div className="dnum">{format(d, "dd")}</div>
                    <div className="dmon">{format(d, "MMM")}</div>
                  </button>
                );
              })}
            </div>

            <div className="slots-head"><Clock size={16} /> Available slots — {format(date, "EEEE, dd MMM")}</div>
            <div className="slot-grid">
              {shownSlots.map((s) => {
                const isTaken = taken.includes(s);
                const active = slot === s;
                return (
                  <button key={s} className={`slot ${active ? "active" : ""}`} disabled={isTaken} onClick={() => setSlot(s)}>
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={(e) => {
            e.preventDefault();
            const result = createBooking({
              customerId: currentUser.id,
              customerName: currentUser.name,
              serviceId: selectedService.id,
              serviceTitle: selectedService.title,
              date: format(date, "yyyy-MM-dd"),
              day: format(date, "EEE"),
              slot,
            });
            if (!result.ok) {
              setToast(result.message);
              setStep(2);
              return;
            }
            setBookedAppointment({
              ...result.booking,
              date: new Date(result.booking.date),
              doctorName: selectedDoctor || null,
            });
            setDone(true);
            setToast("Appointment confirmed!");
          }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Your details</h2>
            <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".25rem" }}>
              We'll send confirmation to your email.
            </p>
            <div className="form-grid">
              <div className="field"><label>Full name</label><input required placeholder="Jane Doe" /></div>
              <div className="field"><label>Phone</label><input required placeholder="+1 555 123 4567" /></div>
              <div className="field full"><label>Email</label><input type="email" required placeholder="jane@example.com" /></div>
              <div className="field full"><label>Reason / notes (optional)</label><textarea rows={3} placeholder="Briefly describe your reason for visit" /></div>
            </div>
            <div className="summary-box">
              <CalendarCheck size={20} />
              <div>
                <div className="stitle">{service?.title}</div>
                <div className="ssub">{format(date, "EEEE, dd MMM yyyy")} · {slot}</div>
              </div>
            </div>
            <div className="nav-row">
              <button type="button" className="btn-soft" onClick={() => setStep(2)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button type="submit" className="btn-hero">
                Confirm appointment <CheckCircle2 size={16} />
              </button>
            </div>
          </form>
        )}

        {step !== 3 && (
          <div className="nav-row">
            <button type="button" className="btn-soft" disabled={step === 1} onClick={() => setStep(step - 1)}>
              <ArrowLeft size={16} /> Back
            </button>
            <button type="button" className="btn-hero" disabled={!canNext} onClick={() => setStep(step + 1)}
              style={{ opacity: canNext ? 1 : .5 }}>
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
