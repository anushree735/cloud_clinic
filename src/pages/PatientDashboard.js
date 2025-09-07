import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getAppointmentsByUserId } from "../services/appointmentService";
import { getEMRsByPatientId } from "../services/emrService";
import StatusLabel from "../components/StatusLabel";
import {
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Box,
  CircularProgress
} from "@mui/material";

export default function PatientDashboard() {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [emrs, setEmrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const appts = await getAppointmentsByUserId(currentUser.uid, "patient");
        setAppointments(appts);

        const emrRecords = await getEMRsByPatientId(currentUser.uid);
        setEmrs(emrRecords);
      } catch (err) {
        setError("Failed to load data. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [currentUser]);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          My Appointments
        </Typography>
        {appointments.length === 0 ? (
          <Typography>No appointments yet.</Typography>
        ) : (
          <List>
            {appointments.map((appt) => (
              <Box key={appt.id}>
                <ListItem>
                  <ListItemText
                    primary={`Date: ${new Date(appt.dateTime.seconds * 1000).toLocaleString()}`}
                    secondary={<><strong>Status:</strong> <StatusLabel status={appt.status} /></>}
                  />
                </ListItem>
                <Divider />
              </Box>
            ))}
          </List>
        )}

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          My Medical Records
        </Typography>
        {emrs.length === 0 ? (
          <Typography>No medical records available.</Typography>
        ) : (
          <List>
            {emrs.map((emr) => (
              <Box key={emr.id}>
                <ListItem>
                  <ListItemText
                    primary={`Diagnosis: ${emr.diagnosis}`}
                    secondary={
                      <>
                        <strong>Prescription:</strong> {emr.prescription} <br />
                        <strong>Notes:</strong> {emr.notes}
                      </>
                    }
                  />
                </ListItem>
                <Divider />
              </Box>
            ))}
          </List>
        )}
      </Paper>
    </Container>
  );
}
