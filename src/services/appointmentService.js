import { db } from "../firebase/firebase";
import { collection, addDoc, query, where, getDocs, doc, updateDoc } from "firebase/firestore";

// Create a new appointment
export async function bookAppointment(appointment) {
  try {
    const docRef = await addDoc(collection(db, "appointments"), appointment);
    return docRef.id;
  } catch (error) {
    throw error;
  }
}

// Get appointments for patient or doctor by user ID
export async function getAppointmentsByUserId(userId, role) {
  try {
    const q =
      role === "patient"
        ? query(collection(db, "appointments"), where("patientId", "==", userId))
        : query(collection(db, "appointments"), where("doctorId", "==", userId));
    const querySnapshot = await getDocs(q);
    const appointments = [];
    querySnapshot.forEach(doc => appointments.push({ id: doc.id, ...doc.data() }));
    return appointments;
  } catch (error) {
    throw error;
  }
}

// Update appointment fields by ID
export async function updateAppointment(appointmentId, updatedData) {
  try {
    const appointmentRef = doc(db, "appointments", appointmentId);
    await updateDoc(appointmentRef, updatedData);
  } catch (error) {
    throw error;
  }
}
