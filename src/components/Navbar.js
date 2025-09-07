import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRole() {
      if (!currentUser) {
        setRole(null);
        setLoading(false);
        return;
      }
      try {
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        } else {
          setRole(null);
        }
      } catch (err) {
        setError("Failed to load user role");
      } finally {
        setLoading(false);
      }
    }
    fetchRole();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <nav aria-label="Main navigation">
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </nav>
    );
  }

  if (loading) {
    return <nav aria-label="Main navigation">Loading...</nav>;
  }

  if (error) {
    return <nav aria-label="Main navigation">Error loading menu</nav>;
  }

  return (
    <nav aria-label="Main navigation" style={{ marginBottom: "20px" }}>
      <Link to="/">Home</Link>
      {role === "patient" && (
        <>
          <Link to="/book">Book Appointment</Link>
          <Link to="/patient">My Dashboard</Link>
        </>
      )}
      {role === "doctor" && <Link to="/doctor">Doctor Dashboard</Link>}
      <Link to="/profile">Profile</Link>
      <button onClick={logout} style={{ marginLeft: "20px" }}>
        Logout
      </button>
    </nav>
  );
}
