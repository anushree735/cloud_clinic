import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { db, auth } from "../firebase/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updatePassword } from "firebase/auth";

export default function Profile() {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({ name: "", contactNumber: "" });
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          setForm({
            name: userDoc.data().name || "",
            contactNumber: userDoc.data().contactNumber || ""
          });
          setRole(userDoc.data().role);
          setEmail(userDoc.data().email);
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [currentUser]);

  async function handleUpdate(e) {
    e.preventDefault();
    setMessage("");
    setUpdatingProfile(true);
    try {
      await updateDoc(doc(db, "users", currentUser.uid), form);
      setMessage("Profile updated.");
    } catch (error) {
      console.error("Failed to update profile:", error);
      setMessage("Failed to update profile.");
    } finally {
      setUpdatingProfile(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setMessage("");
    if (password.length < 6) {
      setMessage("Password should be at least 6 characters.");
      return;
    }
    setUpdatingPassword(true);
    try {
      await updatePassword(auth.currentUser, password);
      setMessage("Password updated.");
      setPassword("");
    } catch (error) {
      console.error("Failed to update password:", error);
      setMessage("Failed to update password.");
    } finally {
      setUpdatingPassword(false);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Profile</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleUpdate}>
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>

        <label>
          Contact Number
          <input
            type="text"
            value={form.contactNumber}
            onChange={e => setForm({ ...form, contactNumber: e.target.value })}
            required
          />
        </label>

        <button type="submit" disabled={updatingProfile}>
          {updatingProfile ? "Updating..." : "Update Profile"}
        </button>
      </form>

      <p><b>Email:</b> {email}</p>
      <p><b>Role:</b> {role}</p>

      <hr />

      <h3>Change Password</h3>
      <form onSubmit={handleChangePassword}>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="New Password"
          required
        />
        <button type="submit" disabled={updatingPassword}>
          {updatingPassword ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
