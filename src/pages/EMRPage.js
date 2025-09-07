import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getEMRByAppointmentId, addOrUpdateEMR } from "../services/emrService";
import { useAuth } from "../contexts/AuthContext";

export default function EMRPage() {
  const { id: appointmentId } = useParams();
  const { currentUser } = useAuth();

  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchEMR() {
      try {
        const emr = await getEMRByAppointmentId(appointmentId);
        if (emr) {
          setDiagnosis(emr.diagnosis || "");
          setPrescription(emr.prescription || "");
          setNotes(emr.notes || "");
        }
      } catch (err) {
        setError("Failed to fetch EMR data.");
      } finally {
        setLoading(false);
      }
    }
    fetchEMR();
  }, [appointmentId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await addOrUpdateEMR({
        appointmentId,
        patientId: "", // TODO: fetch patientId if required
        doctorId: currentUser.uid,
        diagnosis,
        prescription,
        notes,
        createdAt: new Date(),
      });
      // Show better feedback if you want; this is simplest solution
      alert("EMR saved successfully");
    } catch (e) {
      setError("Failed to save EMR");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Manage EMR</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Diagnosis</label>
        <textarea
          value={diagnosis}
          onChange={e => setDiagnosis(e.target.value)}
          required
        />

        <label>Prescription</label>
        <textarea
          value={prescription}
          onChange={e => setPrescription(e.target.value)}
          required
        />

        <label>Additional Notes</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save EMR"}
        </button>
      </form>
    </div>
  );
}
