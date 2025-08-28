import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// ✅ Import MUI
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
 
} from '@mui/material';

import { Edit, Delete, Visibility } from '@mui/icons-material';


function List() {
  const [voitures, setVoitures] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/voitures")
      .then(res => setVoitures(res.data))
  }, []);

  const deleteVoiture = (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette voiture ?")) return;

    axios.delete(`http://127.0.0.1:8000/api/voitures/${id}`)
      .then(res => {
        alert(res.data.message);
        setVoitures(voitures.filter(v => v.id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
        🚗 Gestion des Voitures
      </Typography>
      <Button
  component={Link}
  to="/addvoiture"
  variant="contained"
  color="primary"
  sx={{ mb: 2 }}
>
  ➕ Ajouter une Voiture
</Button>
      <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>N° Voiture</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Marque</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Modèle</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Année</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Couleur</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Prix</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Disponible</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }} colSpan={3} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {voitures && voitures.map((data) => (
              <TableRow key={data.id} hover>
                <TableCell>{data.id}</TableCell>
                <TableCell>{data.marque?.nom ?? "—"}</TableCell>
                <TableCell>{data.modele}</TableCell>
                <TableCell>{data.annee}</TableCell>
                <TableCell>{data.couleur}</TableCell>
                <TableCell>{data.prix} MAD</TableCell>
                <TableCell>{data.disponible ? "✅ Oui" : "❌ Non"}</TableCell>
                <TableCell align="center">
                  <Link to={`edit/${data.id}`} style={{ textDecoration: "none" }}>
                    <IconButton color="primary">
                      <Edit />
                    </IconButton>
                  </Link>
                </TableCell>
                <TableCell align="center">
                <Link to={`/voitures/${data.id}`} style={{ textDecoration: "none" }}>
  <IconButton color="info" aria-label="Voir détails">
    <Visibility />
  </IconButton>
</Link>

                </TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => deleteVoiture(data.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default List;
