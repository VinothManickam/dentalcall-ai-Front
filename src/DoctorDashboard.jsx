import { useCallback, useEffect, useMemo, useState } from "react";
import "./DoctorDashboard.css";

function getPatientName(appointment) {
  if (typeof appointment.patient === "object" && appointment.patient !== null) {
    return appointment.patient.name || "Unknown patient";
  }

  return appointment.patient_name || appointment.name || "Unknown patient";
}

function getPatientPhone(appointment) {
  if (typeof appointment.patient === "object" && appointment.patient !== null) {
    return appointment.patient.phone || "Not provided";
  }

  return appointment.phone || "Not provided";
}

function formatDate(value) {
  if (!value) return "Not provided";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/appointments/");

      if (!response.ok) {
        throw new Error(`Could not load appointments (${response.status})`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected appointment API response.");
      }

      setAppointments(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const filteredAppointments = useMemo(() => {
    if (filter === "ALL") return appointments;

    return appointments.filter(
      (appointment) =>
        String(appointment.status).toUpperCase() === filter
    );
  }, [appointments, filter]);

  const bookedCount = appointments.filter(
    (item) => String(item.status).toUpperCase() === "BOOKED"
  ).length;

  const cancelledCount = appointments.filter(
    (item) => String(item.status).toUpperCase() === "CANCELLED"
  ).length;

  async function handleCancel(appointmentId) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    setCancellingId(appointmentId);
    setError("");

    try {
      const response = await fetch(
        `/api/appointments/${appointmentId}/cancel/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to cancel appointment.");
      }

      await fetchAppointments();
    } catch (err) {
      setError(err.message || "Cancellation failed.");
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="doctor-page">
      <aside className="doctor-sidebar">
        <div className="doctor-brand">
          <div className="brand-icon">✚</div>
          <div>
            <h2>DentalCall AI</h2>
            <span>Clinic management</span>
          </div>
        </div>

        <nav className="doctor-nav">
          <a className="active" href="/doctor">
            <span>▦</span> Dashboard
          </a>
          <a href="/doctor#appointments">
            <span>▤</span> Appointments
          </a>
          <a href="/doctor#patients">
            <span>♙</span> Patients
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="doctor-avatar">DR</div>
          <div>
            <strong>Doctor</strong>
            <span>Clinic dashboard</span>
          </div>
        </div>
      </aside>

      <main className="doctor-main">
        <header className="doctor-header">
          <div>
            <p className="eyebrow">CLINIC MANAGEMENT</p>
            <h1>Doctor Dashboard</h1>
            <p className="header-subtitle">
              Manage your dental clinic appointments.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchAppointments}
            disabled={loading}
          >
            ↻ {loading ? "Loading..." : "Refresh"}
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total appointments</span>
            <strong>{appointments.length}</strong>
            <span className="stat-icon blue">▤</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Booked appointments</span>
            <strong>{bookedCount}</strong>
            <span className="stat-icon green">✓</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Cancelled appointments</span>
            <strong>{cancelledCount}</strong>
            <span className="stat-icon red">×</span>
          </div>
        </section>

        <section className="appointments-section" id="appointments">
          <div className="section-heading">
            <div>
              <h2>Appointments</h2>
              <p>Patient bookings received by DentalCall AI</p>
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter appointments"
            >
              <option value="ALL">All appointments</option>
              <option value="BOOKED">Booked</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading ? (
            <div className="dashboard-message">
              Loading appointments...
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="dashboard-message">
              <div className="empty-icon">▤</div>
              <h3>No appointments found</h3>
              <p>New patient bookings will appear here.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="appointment-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Phone</th>
                    <th>Date & Time</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.map((appointment) => {
                    const status = String(
                      appointment.status || "UNKNOWN"
                    ).toUpperCase();

                    return (
                      <tr key={appointment.id}>
                        <td>#{appointment.id}</td>

                        <td className="patient-cell">
                          <div className="patient-avatar">
                            {getPatientName(appointment)
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          <strong>{getPatientName(appointment)}</strong>
                        </td>

                        <td>{getPatientPhone(appointment)}</td>

                        <td>
                          {formatDate(appointment.appointment_date)}
                        </td>

                        <td>{appointment.reason || "General checkup"}</td>

                        <td>
                          <span
                            className={`status-pill ${status.toLowerCase()}`}
                          >
                            {status}
                          </span>
                        </td>

                        <td>
                          {status === "BOOKED" ? (
                            <button
                              className="cancel-button"
                              onClick={() => handleCancel(appointment.id)}
                              disabled={cancellingId === appointment.id}
                            >
                              {cancellingId === appointment.id
                                ? "Cancelling..."
                                : "Cancel"}
                            </button>
                          ) : (
                            <span className="no-action">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="doctor-footer">
          DentalCall AI · Doctor Dashboard
        </footer>
      </main>
    </div>
  );
}