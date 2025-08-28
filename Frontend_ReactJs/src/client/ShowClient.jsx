import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, CardActions, Button } from "@mui/material";
// import axios from 'axios';
 export default function ShowClient() {
  const [client, setClient] = useState([]);
  const{id}=useParams();
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/clients/${id}`)
      .then(res => setClient(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <Card sx={{ maxWidth: 400, borderRadius: 3, boxShadow: 4, m: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          👤 {client.nom} {client.prenom}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          📧 Email : {client.email}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          📱 Téléphone : {client.telephone}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          🏠 Adresse : {client.adresse}
        </Typography>
      </CardContent>

      <CardActions>
        <Button variant="outlined" color="secondary" onClick={() => window.history.back()}>
          Fermer
        </Button>
      </CardActions>
    </Card>
  )
 }



