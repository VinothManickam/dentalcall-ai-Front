# DentalCall AI – Frontend

DentalCall AI is an AI-powered dental clinic receptionist frontend built with React.js and Vite. It provides a patient chat interface for appointment booking and a Doctor Dashboard for managing appointments.

## Features

### Patient Interface
- Clean and responsive chat interface.
- AI receptionist conversation.
- Patient appointment booking interaction.
- Chat session management.
- Real-time API communication with Django backend.

### Doctor Dashboard
- View all patient appointments.
- View patient name and phone number.
- View appointment date and time.
- View appointment reason.
- Filter booked and cancelled appointments.
- Cancel appointments.
- Appointment statistics.

## Technology Stack

- React.js
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- Fetch API

## Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── DoctorDashboard.jsx
│   ├── DoctorDashboard.css
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/VinothManickam/dentalcall-ai-Front.git
cd dentalcall-ai-Front
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173/
```

## Application Pages

### Patient Chat Interface

```text
http://localhost:5173/
```

Patients can communicate with the AI receptionist and request dental appointments.

### Doctor Dashboard

```text
http://localhost:5173/doctor
```

Doctors can view patient appointment information and manage bookings.

## Backend Integration

The frontend communicates with the Django REST API using Fetch API.

Vite development proxy:

```javascript
server: {
  proxy: {
    "/api": {
      target: "http://127.0.0.1:8000",
      changeOrigin: true
    }
  }
}
```

## Run the Application

Start the Django backend separately:

```bash
python manage.py runserver
```

Start the React frontend:

```bash
cd frontend
npm run dev
```

## Future Enhancements

- Doctor login interface.
- Patient registration interface.
- Appointment calendar.
- Real-time notifications.
- Responsive mobile dashboard.
- Voice-based receptionist interface.

---

**DentalCall AI – Making Dental Appointment Booking Smarter with AI.**
