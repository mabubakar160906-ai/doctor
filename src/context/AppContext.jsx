import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(null);

const seedServices = [
  { id: "svc-1", title: "Cardiology", description: "Heart and vascular specialist consultations.", duration: 30, status: "active" },
  { id: "svc-2", title: "Neurology", description: "Brain and nervous system medical care.", duration: 45, status: "active" },
  { id: "svc-3", title: "Pediatrics", description: "Child and infant focused clinical services.", duration: 30, status: "active" },
  { id: "svc-4", title: "Orthopedics", description: "Bone, joint and mobility treatment.", duration: 40, status: "active" },
  { id: "svc-5", title: "General Medicine", description: "Primary care and routine checkups.", duration: 20, status: "active" },
];

const seedStaff = [
  { id: "staff-1", name: "Dr. Sarah Bennett", email: "staff@medicare.com", password: "123456", role: "Staff/Provider" },
  { id: "admin-1", name: "Admin User", email: "admin@medicare.com", password: "123456", role: "Admin" },
];

const seedAvailability = [
  { id: "av-1", staffId: "staff-1", day: "Mon", slot: "09:00" },
  { id: "av-2", staffId: "staff-1", day: "Tue", slot: "10:00" },
  { id: "av-3", staffId: "staff-1", day: "Wed", slot: "11:00" },
  { id: "av-4", staffId: "staff-1", day: "Thu", slot: "14:00" },
  { id: "av-5", staffId: "staff-1", day: "Fri", slot: "15:00" },
];

function readLocal(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const existing = readLocal("medicare_users", []);
    const merged = [...seedStaff, ...existing.filter((x) => !seedStaff.some((s) => s.email === x.email))];
    writeLocal("medicare_users", merged);
    return merged;
  });
  const [services, setServices] = useState(() => readLocal("medicare_services", seedServices));
  const [availability, setAvailability] = useState(() => readLocal("medicare_availability", seedAvailability));
  const [bookings, setBookings] = useState(() => readLocal("medicare_bookings", []));
  const [currentUser, setCurrentUser] = useState(() => readLocal("medicare_current_user", null));

  const activeServices = useMemo(
    () => services.filter((s) => s.status === "active"),
    [services],
  );

  const registerUser = ({ name, email, password, role }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, message: "Email already exists." };
    const user = { id: makeId("usr"), name, email, password, role };
    const next = [...users, user];
    setUsers(next);
    writeLocal("medicare_users", next);
    return { ok: true, user };
  };

  const loginUser = ({ email, password }) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!found) return { ok: false, message: "Invalid credentials." };
    setCurrentUser(found);
    writeLocal("medicare_current_user", found);
    return { ok: true, user: found };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem("medicare_current_user");
  };

  const addService = (payload) => {
    const service = { id: makeId("svc"), ...payload };
    const next = [...services, service];
    setServices(next);
    writeLocal("medicare_services", next);
  };

  const updateService = (id, patch) => {
    const next = services.map((s) => (s.id === id ? { ...s, ...patch } : s));
    setServices(next);
    writeLocal("medicare_services", next);
  };

  const deleteService = (id) => {
    const next = services.filter((s) => s.id !== id);
    setServices(next);
    writeLocal("medicare_services", next);
  };

  const setStaffAvailability = (staffId, day, slot) => {
    const duplicate = availability.some((a) => a.staffId === staffId && a.day === day && a.slot === slot);
    if (duplicate) return { ok: false, message: "Availability already exists." };
    const entry = { id: makeId("av"), staffId, day, slot };
    const next = [...availability, entry];
    setAvailability(next);
    writeLocal("medicare_availability", next);
    return { ok: true };
  };

  const removeAvailability = (id) => {
    const next = availability.filter((a) => a.id !== id);
    setAvailability(next);
    writeLocal("medicare_availability", next);
  };

  const createBooking = ({ customerId, customerName, serviceId, serviceTitle, date, day, slot }) => {
    const conflict = bookings.some(
      (b) => b.date === date && b.slot === slot && b.status !== "cancelled",
    );
    if (conflict) return { ok: false, message: "This slot is already booked." };

    const assigned = availability.find((a) => a.day === day && a.slot === slot);
    const booking = {
      id: makeId("bk"),
      customerId,
      customerName,
      serviceId,
      serviceTitle,
      date,
      slot,
      day,
      status: "pending",
      assignedStaffId: assigned?.staffId ?? null,
      createdAt: new Date().toISOString(),
    };
    const next = [...bookings, booking];
    setBookings(next);
    writeLocal("medicare_bookings", next);
    return { ok: true, booking };
  };

  const updateBookingStatus = (id, status) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(next);
    writeLocal("medicare_bookings", next);
  };

  const cancelBooking = (id, byCustomer = false) => {
    const next = bookings.map((b) => {
      if (b.id !== id) return b;
      return { ...b, status: byCustomer ? "cancelled" : "cancelled" };
    });
    setBookings(next);
    writeLocal("medicare_bookings", next);
  };

  const value = {
    users,
    currentUser,
    services,
    activeServices,
    availability,
    bookings,
    registerUser,
    loginUser,
    logoutUser,
    addService,
    updateService,
    deleteService,
    setStaffAvailability,
    removeAvailability,
    createBooking,
    updateBookingStatus,
    cancelBooking,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
}
