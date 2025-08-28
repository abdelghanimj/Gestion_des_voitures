import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";
import axios from 'axios';
export default function CreateClient() {
    const navigate = useNavigate();
    
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
   
   
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit=(e)=>{
    e.preventDefault()
    axios.post('http://localhost:8000/api/clients',formData)
    navigate('/clients')
    
    
  
  }
  return (
     <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          ➕ Ajouter un Client
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="NOM"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Prénom"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Téléphone"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Adresse"
            name="adresse"
            type="text"
            value={formData.adresse}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

         

          <Box display="flex" justifyContent="space-between" mt={3}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
            >
              Enregistrer
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/")}
            >
              Annuler
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}
