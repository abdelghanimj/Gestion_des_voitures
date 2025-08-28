import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";

function CreateVoiture() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    marque: "",
    modele: "",
    annee: "",
    couleur: "",
    prix: "",
    disponible: true,
   
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/voitures", formData);
      navigate("/voitures"); // 👉 Redirection après succès
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          ➕ Ajouter une voiture
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Marque"
            name="marque"
            value={formData.marque}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Modèle"
            name="modele"
            value={formData.modele}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Année"
            name="annee"
            type="number"
            value={formData.annee}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Couleur"
            name="couleur"
            value={formData.couleur}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Prix (MAD)"
            name="prix"
            type="number"
            value={formData.prix}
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
  );
}

export default CreateVoiture;
