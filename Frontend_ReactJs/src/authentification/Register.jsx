import axios from "axios";
import { useState } from "react";
import { Container, TextField, Button, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: ""
  });
 const navigate=useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 const [success, setSuccess] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register", form);
      console.log("✅ Inscription réussie :", res.data);
       setSuccess("Inscription réussie ! Vous pouvez vous connecter.");
       navigate('/')
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      console.error("❌ Erreur :", err.response.data);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          📝 Inscription
        </Typography>
        {success && <Typography color="success.main">{success}</Typography>}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Nom"
            name="name"
            fullWidth
            margin="normal"
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={form.email}
            onChange={handleChange}
          />
          <TextField
            label="Mot de passe"
            name="password"
            type="password"
            fullWidth
            margin="normal"
           
            onChange={handleChange}
          />
           <TextField
            label="Confirmer Mot de passe"
            name="password_confirmation"
            type="password"
            fullWidth
            margin="normal"
            
            onChange={handleChange}
          />

          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            S’inscrire
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default Register;
