import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { collection, getDocs, query, where, addDoc } from "firebase/firestore";
import emailjs from 'emailjs-com';

export default function BookAppointment() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [dateTime, setDateTime] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch list of doctors from Firestore users collection
    async function fetchDoctors() {
      const q = query(collection(db, "users"), where("role", "==", "doctor"));
      const querySnapshot = await getDocs(q);
      let docsList = [];
      querySnapshot.forEach(doc => docsList.push({ id: doc.id, ...doc.data() }));
      setDoctors(docsList);
    }
    fetchDoctors();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!selectedDoctor || !dateTime) {
      setError("Please select a doctor and date/time.");
      return;
    }

    setLoading(true);

    try {
      // Add appointment to Firestore
      await addDoc(collection(db, "appointments"), {
        patientId: currentUser.uid,
        doctorId: selectedDoctor,
        dateTime: new Date(dateTime),
        status: "booked",
        notes: "",
      });

      // Find doctor object from selectedDoctor to get email/name for email notification
      const doctor = doctors.find(doc => doc.id === selectedDoctor);

      // Send email using EmailJS (replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_USER_ID)
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        patient_email: currentUser.email,
        doctor_name: doctor?.name || "",
        appointment_date: new Date(dateTime).toLocaleString(),
      }, 'YOUR_USER_ID');

      alert('Appointment booked and email sent!');

      navigate("/"); // Redirect after success
    } catch (err) {
      console.error(err);
      setError("Failed to book appointment or send email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Book Appointment</h2>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Doctor</label>
        <select onChange={e => setSelectedDoctor(e.target.value)} value={selectedDoctor} required>
          <option value="">Select Doctor</option>
          {doctors.map(doc => (
            <option key={doc.id} value={doc.id}>
              {doc.name} - {doc.specialization}
            </option>
          ))}
        </select>

        <label>Date & Time</label>
        <input 
          type="datetime-local" 
          value={dateTime} 
          onChange={e => setDateTime(e.target.value)} 
          required 
        />

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>
    </div>
  );
}
