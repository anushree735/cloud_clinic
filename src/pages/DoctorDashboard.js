import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getAppointmentsByUserId } from "../services/appointmentService";
import Appointment from "../components/Appointment";
import { Link } from "react-router-dom";

export default function DoctorDashboard() {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchAppointments() {
    if (!currentUser) return;
    try {
      const data = await getAppointmentsByUserId(currentUser.uid, "doctor");
      setAppointments(data);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAppointments();
  }, [currentUser]);

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div>
      <h2>My Patients' Appointments</h2>
      {appointments.length === 0 && <p>No appointments scheduled.</p>}
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {appointments.map((appt) => (
          <li key={appt.id} style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
            <p><strong>Patient ID:</strong> {appt.patientId}</p>
            <Appointment appt={appt} onStatusChange={fetchAppointments} />
            <p>
              <strong>Manage EMR:</strong>{" "}
              <Link to={`/emr/${appt.id}`} target="_blank" rel="noreferrer">
                View EMR
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
