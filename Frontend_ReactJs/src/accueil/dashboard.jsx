import { Container, Grid, Card, CardContent, Typography } from "@mui/material";
import { People, DirectionsCar, ShoppingCart } from "@mui/icons-material";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const[client,setClient]=useState([]);
    const[voiture,setVoiture]=useState([]);
    const[location,setLocation]=useState([]);
    useEffect(()=>{
        axios.get('http://localhost:8000/api/clientsCount').then((res)=>setClient(res.data))
         axios.get('http://localhost:8000/api/voitureCount').then((res)=>setVoiture(res.data))
         axios.get('http://localhost:8000/api/reservations/count').then((res)=>setLocation(res.data))
    },[])
  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
        📊 Tableau de Bord
      </Typography>

      <Grid container spacing={3}>
        {/* Card Clients */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: "#1976d2", color: "white", borderRadius: 3, boxShadow: 5 }}>
            <CardContent>
              <People fontSize="large" />
              <Typography variant="h6">Clients</Typography>
              <Typography variant="h4" fontWeight="bold">{client}</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card Voitures */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: "#388e3c", color: "white", borderRadius: 3, boxShadow: 5 }}>
            <CardContent>
              <DirectionsCar fontSize="large" />
              <Typography variant="h6">Voitures</Typography>
              <Typography variant="h4" fontWeight="bold">{voiture}</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card Réservations */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: "#f57c00", color: "white", borderRadius: 3, boxShadow: 5 }}>
            <CardContent>
              <ShoppingCart fontSize="large" />
              <Typography variant="h6">Réservations</Typography>
              <Typography variant="h4" fontWeight="bold">{location}</Typography>
            </CardContent>
          </Card>
        </Grid>
        
      </Grid>
    </Container>
  );
}

export default Dashboard;
