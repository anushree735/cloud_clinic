import React, { useState } from "react";
import { updateAppointment } from "../services/appointmentService";

function Appointment({ appt, onStatusChange }) {
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setLoading(true);
    try {
      await updateAppointment(appt.id, { status: newStatus });
      onStatusChange(); // Refresh parent list
    } catch (error) {
      alert("Failed to update status");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p><strong>Date: </strong> {new Date(appt.dateTime.seconds * 1000).toLocaleString()}</p>
      <p>
        <strong>Status: </strong>
        <select value={appt.status} onChange={handleStatusChange} disabled={loading}>
          <option value="booked">Booked</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </p>
    </div>
  );
}

export default Appointment;
