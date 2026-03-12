# 🏥 MediBook — Hospital Appointment Booking System

A full-stack hospital appointment booking system built with **React**, **Express.js**, **Tailwind CSS**, and **MySQL**.

---

## 📁 Project Structure

```
hospital-booking/
├── backend/                  # Express.js API server
│   ├── config/db.js          # MySQL connection pool
│   ├── middleware/auth.js     # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js           # Register, Login, Me
│   │   ├── doctors.js        # Doctor listing, detail, slots
│   │   ├── appointments.js   # Book, manage appointments
│   │   └── departments.js    # Department listing
│   ├── server.js             # Express app entry point
│   ├── .env.example          # Environment variables template
│   └── package.json
├── frontend/                 # React + Tailwind app
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Auth.jsx          # Login & Register
│   │   │   ├── Doctors.jsx       # Browse doctors
│   │   │   ├── DoctorDetail.jsx  # Booking page
│   │   │   ├── Appointments.jsx  # Patient appointments
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/api.js   # Axios API layer
│   │   ├── App.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   └── package.json
└── database/
    └── schema.sql            # Full schema + seed data
```

---

## 🚀 Getting Started

### 1. Database Setup

```bash
# Start MySQL and run the schema
mysql -u root -p < database/schema.sql
```

This creates:
- `hospital_booking` database
- All tables (users, departments, doctors, appointments)
- 8 departments and 8 sample doctors
- Admin user: `admin@hospital.com` / `Admin@123`

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment config
cp .env.example .env

# Edit .env with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=hospital_booking
# JWT_SECRET=your_secret_key

# Start the server
npm run dev       # Development (with nodemon)
npm start         # Production
```

Backend runs at: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs at: `http://localhost:3000`

> The frontend proxies API requests to `localhost:5000` via the `proxy` field in `package.json`.

---

## 🔑 Demo Credentials

| Role    | Email                   | Password   |
|---------|-------------------------|------------|
| Admin   | admin@hospital.com      | Admin@123  |
| Patient | Register a new account  | Any        |

---

## ✨ Features

### Patient Portal
- **🔐 Auth** — Register, login with JWT
- **🔍 Browse Doctors** — Search by name/specialty, filter by department
- **📅 Book Appointments** — Real-time slot availability with date picker
- **📋 My Appointments** — View, filter, and cancel appointments

### Admin Dashboard
- **📊 Statistics** — Total appointments, patients, doctors, today's count
- **✅ Manage Appointments** — Confirm, complete, cancel any appointment
- **📝 Doctor's Notes** — Add clinical notes to any appointment
- **🔍 Filter View** — Filter by status

### Medical Features
- 8 Departments (Cardiology, Neurology, Orthopedics, etc.)
- 8 Specialist Doctors with real profiles
- Configurable availability days and consultation hours
- Slot duration management (15/30/45/60 min)
- Conflict detection (double-booking prevention)

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router v6         |
| Styling   | Tailwind CSS (custom theme)       |
| HTTP      | Axios                             |
| Backend   | Express.js, Node.js               |
| Database  | MySQL 8 with mysql2               |
| Auth      | JWT + bcryptjs                    |
| Utilities | date-fns, react-hot-toast         |

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` — Create patient account
- `POST /api/auth/login` — Login and get JWT
- `GET  /api/auth/me` — Get current user (protected)

### Departments
- `GET /api/departments` — List all departments with doctor counts

### Doctors
- `GET /api/doctors` — List doctors (filter: `search`, `department_id`)
- `GET /api/doctors/:id` — Doctor details
- `GET /api/doctors/:id/slots?date=YYYY-MM-DD` — Available time slots

### Appointments
- `GET  /api/appointments` — Patient's own / Admin gets all
- `POST /api/appointments` — Book appointment (protected)
- `PUT  /api/appointments/:id/status` — Update status (protected)
- `PUT  /api/appointments/:id/notes` — Add notes (admin only)
- `GET  /api/appointments/stats` — Dashboard stats (admin only)

---

## 🔧 Customization

### Add More Doctors
```sql
INSERT INTO doctors (name, email, department_id, specialization, consultation_fee, available_days)
VALUES ('Dr. New Doctor', 'new@hospital.com', 1, 'Specialty', 200.00, 'Mon,Wed,Fri');
```

### Change Slot Duration
Update `slot_duration` for a doctor (in minutes):
```sql
UPDATE doctors SET slot_duration = 45 WHERE id = 1;
```

### Add Departments
```sql
INSERT INTO departments (name, description, icon) VALUES ('Radiology', 'Imaging specialists', 'activity');
```
