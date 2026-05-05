# MediCare Hospital — Appointment Booking (Frontend)

A modern, responsive hospital appointment booking website built with **React + Vite (JavaScript)**, **Bootstrap 5**, and custom CSS3. Frontend-only (no backend) — the booking flow is fully interactive on the client.

## Tech stack

- React 18 + Vite (JavaScript, `App.jsx`)
- React Router DOM v6
- Bootstrap 5 (via CDN in `index.html`) + custom CSS3 design system
- `lucide-react` icons, `date-fns` for date helpers

## Features

- Home, Services, Doctors, About, Contact, and 3-step Book Appointment pages
- Responsive layout (mobile / tablet / desktop)
- Dynamic JS interactivity:
  - Multi-step booking wizard
  - Date selector with simulated real-time slot availability (taken slots are disabled)
  - Mobile menu toggle
  - Contact / booking form validation + toast notifications
- Modern medical design: teal + white palette, Plus Jakarta Sans + Inter typography

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx              # Routes
  main.jsx             # Entry
  styles.css           # Design system + components
  components/
    Header.jsx
    Footer.jsx
    Toast.jsx
  pages/
    Home.jsx
    Services.jsx
    Doctors.jsx
    About.jsx
    Contact.jsx
    Book.jsx           # 3-step appointment wizard
    NotFound.jsx
  assets/              # Doctor + hero images
```
