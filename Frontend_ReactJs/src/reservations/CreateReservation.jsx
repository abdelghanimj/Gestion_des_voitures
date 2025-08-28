import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";

function CreateReservation() {
  const navigate = useNavigate();

  // States
  const [clients, setClients] = useState([]);
  const [marques, setMarques] = useState([]);

  // Récupération clients et marques
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/reservations/create")
      .then((res) => {
        setClients(res.data.clients);
        setMarques(res.data.marques);
      })
      .catch((err) => console.error(err));
  }, []);

  // Données du formulaire
    // Données du formulaire
  const [formData, setFormData] = useState({
    client_id: "",
    marque_id: "",
    date_debut: "",
    date_fin: "",
    prix: "",
    statut: "réservé", // 👈 valeur par défaut
  });


  // Gestion des changements
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/reservations", formData);
      navigate("/reservations"); // redirection après succès
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          ➕ Ajouter une Réservation
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          {/* Select Client */}
          <FormControl fullWidth margin="normal">
            <InputLabel>Client</InputLabel>
            <Select
              name="client_id"
              value={formData.client_id}
              onChange={handleChange}
            >
              {clients.map((client) => (
                <MenuItem key={client.id} value={client.id}>
                  {client.nom} {client.prenom}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Select Marque */}
          <FormControl fullWidth margin="normal">
            <InputLabel>Marque</InputLabel>
            <Select
              name="marque_id"
              value={formData.marque_id}
              onChange={handleChange}
            >
              {marques.map((marque) => (
                <MenuItem key={marque.id} value={marque.id}>
                  {marque.nom}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Modèle */}
          <TextField
            
            name="date_debut"
            value={formData.date_debut}
            onChange={handleChange}
            fullWidth
            margin="normal"
            type="date"
          />

          {/* Année */}
          <TextField
            
            name="date_fin"
            type="date"
            value={formData.date_fin}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          {/* Couleur */}
          

          {/* Prix */}
          <TextField
            label="Prix (MAD)"
            name="prix"
            type="number"
            value={formData.prix}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
           <input
            
            name="statue"
            type="hidden"
            value={formData.statut}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          {/* Image */}
          

          {/* Boutons */}
          <Box display="flex" justifyContent="space-between" mt={3}>
            <Button type="submit" variant="contained" color="primary">
              Enregistrer
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/reservations")}
            >
              Annuler
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default CreateReservation;
