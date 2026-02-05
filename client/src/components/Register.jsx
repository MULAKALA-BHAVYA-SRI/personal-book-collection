import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Link as MuiLink,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      alert("Registration successful! Redirecting to login...");
      navigate("/login");
    } catch (err) {
      console.error(
        "❌ Registration error:",
        err.response?.data || err.message
      );
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        maxWidth: 400,
        mx: "auto",
        mt: 10,
        borderRadius: 4,
        backgroundColor: "#f3e8ff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography variant="h5" mb={2} sx={{ fontWeight: 600 }}>
        Register
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          fullWidth
          margin="normal"
          required
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          sx={{ borderRadius: 2 }}
        />
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          sx={{ borderRadius: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          sx={{ borderRadius: 2 }}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 2, borderRadius: 3 }}
        >
          Register
        </Button>
        <Typography mt={2} textAlign="center">
          Already have an account?{" "}
          <MuiLink component={Link} to="/login">
            Login
          </MuiLink>
        </Typography>
      </form>
    </Paper>
  );
};

export default Register;
