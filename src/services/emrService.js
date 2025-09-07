import { db } from "../firebase/firebase";
import { collection, addDoc, getDocs, query, where, doc, updateDoc } from "firebase/firestore";

// Add or update EMR record
export async function addOrUpdateEMR(emrData) {
  if (emrData.id) {
    // Update existing EMR
    const emrRef = doc(db, "emr", emrData.id);
    await updateDoc(emrRef, emrData);
    return emrData.id;
  } else {
    // Add new EMR
    const docRef = await addDoc(collection(db, "emr"), emrData);
    return docRef.id;
  }
}

// Get EMR by appointmentId (returns id and data)
export async function getEMRByAppointmentId(appointmentId) {
  const q = query(collection(db, "emr"), where("appointmentId", "==", appointmentId));
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    const docSnap = querySnapshot.docs;
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}

// Fetch EMR records for a patient
export async function getEMRsByPatientId(patientId) {
  const q = query(collection(db, "emr"), where("patientId", "==", patientId));
  const querySnapshot = await getDocs(q);
  let emrs = [];
  querySnapshot.forEach(doc => {
    emrs.push({ id: doc.id, ...doc.data() });
  });
  return emrs;
}
