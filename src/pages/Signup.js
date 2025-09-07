import React, { useRef, useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { setDoc, doc } from "firebase/firestore";
import {
  Container,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Typography,
  Box,
} from "@mui/material";

export default function Signup() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const nameRef = useRef();
  const contactRef = useRef();
  const [role, setRole] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic client-side password length validation
    if (passwordRef.current.value.length < 6) {
      setError("Password should be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value
      );
      const user = userCredential.user;

      // Save user profile info in Firestore 'users' collection
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: emailRef.current.value,
        role,
        name: nameRef.current.value || "",
        contactNumber: contactRef.current.value || "",
      });

      // Redirect based on role
      if (role === "doctor") {
        navigate("/doctor");
      } else if (role === "patient") {
        navigate("/patient");
      } else {
        navigate("/");
      }
    } catch (err) {
      // Provide Firebase error message if available
      setError(err.message || "Failed to create an account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom>
          Sign Up
        </Typography>
        {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            inputRef={emailRef}
            required
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            inputRef={passwordRef}
            required
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Full Name"
            variant="outlined"
            fullWidth
            inputRef={nameRef}
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Contact Number"
            variant="outlined"
            fullWidth
            inputRef={contactRef}
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }} disabled={loading}>
            <InputLabel>Role</InputLabel>
            <Select
              value={role}
              label="Role"
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <MenuItem value="patient">Patient</MenuItem>
              <MenuItem value="doctor">Doctor</MenuItem>
            </Select>
          </FormControl>
          <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>
      </Box>
    </Container>
  );
}
