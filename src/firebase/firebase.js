import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase config object
const firebaseConfig = {
  apiKey: "AIzaSyBA5Guyj4zP3sYsMJVStnrwnNb_79EJUks",
  authDomain: "clinicapp-c720b.firebaseapp.com",
  projectId: "clinicapp-c720b",
  storageBucket: "clinicapp-c720b.appspot.com",
  messagingSenderId: "420183267838",
  appId: "1:420183267838:web:bbd1f79e636f2ea93c08af",
  measurementId: "G-SRLPX2YSEL",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export auth and Firestore instances for use in other files
export const auth = getAuth(app);
export const db = getFirestore(app);
