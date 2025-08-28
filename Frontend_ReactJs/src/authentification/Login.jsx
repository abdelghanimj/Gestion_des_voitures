import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Container, Paper, Typography, Box } from "@mui/material";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
 const navigate=useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", form);
      console.log("✅ Login réussi :", res.data);
      localStorage.setItem("token", res.data.token);
      navigate('/dashboard')

    } catch (err) {
      console.error("❌ Erreur login :", err.response?.data || err.message);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }} elevation={4}>
        <Typography variant="h5" align="center">🔐 Connexion</Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            name="email"
            
            onChange={handleChange}
          />
          <TextField
            label="Mot de passe"
            type="password"
            fullWidth
            margin="normal"
            name="password"
            
            onChange={handleChange}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Se connecter
          </Button>
        </Box>
      </Paper>{console.log(form)}
    </Container>
  );
}

export default Login;
