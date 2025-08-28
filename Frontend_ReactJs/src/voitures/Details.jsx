import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";

function ShowVoiture() {
  const { id } = useParams();
  const [voiture, setVoiture] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/voitures/${id}`)
      .then((res) => setVoiture(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!voiture) return <Typography align="center">Chargement...</Typography>;

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ boxShadow: 4, borderRadius: 3 }}>
        {/* Si tu as une image dans ton API */}
        {voiture.image && (
          <CardMedia
            component="img"
            height="250"
            image={voiture.image}
            alt={voiture.modele}
          />
        )}

        <CardContent>
          <Typography variant="h5" gutterBottom align="center">
            🚘 {voiture.marque?.nom} {voiture.modele}
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body1">
              <strong>Année :</strong> {voiture.annee}
            </Typography>
            <Typography variant="body1">
              <strong>Couleur :</strong> {voiture.couleur}
            </Typography>
            <Typography variant="body1">
              <strong>Prix :</strong> {voiture.prix} MAD
            </Typography>
            <Typography variant="body1">
              <strong>Disponible :</strong>{" "}
              {voiture.disponible ? "✅ Oui" : "❌ Non"}
            </Typography>
          </Box>

          <Box display="flex" justifyContent="space-between">
            <Link to="/voitures" style={{ textDecoration: "none" }}>
              <Button variant="outlined" color="secondary">
                Retour
              </Button>
            </Link>

            <Link to={`/edit/${voiture.id}`} style={{ textDecoration: "none" }}>
              <Button variant="contained" color="primary">
                Modifier
              </Button>
            </Link>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default ShowVoiture;
