import { useEffect, useState } from 'react';
import axios, { Axios } from 'axios';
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
  Chip,
 
} from '@mui/material';

import { Edit, Delete, Visibility } from '@mui/icons-material';


export default function ListReservations() {
    const[reservations,setReservations]=useState([]);
    
    useEffect(()=>{
      axios.get('http://127.0.0.1:8000/api/reservations').then((res)=>setReservations(res.data))
      
    },[])
    const deleteReservation=(id)=>{
      if(!window.confirm("Voulez-vous vraiment supprimer cette Résérvation ?"))return;
         axios.delete(`http://127.0.0.1:8000/api/reservations/${id}`).then((res)=>{
          setReservations(reservations.filter((u)=>u.id!=id))
          console.error(res)
         })
    }
     const getStatutChip = (statut) => {
    switch (statut) {
      case "réservé":
        return <Chip label="Réservé" color="warning" />;
      case "en_cours":
        return <Chip label="En cours" color="primary" />;
      case "terminé":
        return <Chip label="Terminé" color="success" />;
      default:
        return <Chip label="Inconnu" />;
    }};
  return (
   <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
         Listes des Résérvations
      </Typography>
      <Button
  component={Link}
  to="/addReservation"
  variant="contained"
  color="primary"
  sx={{ mb: 2 }}
>
  ➕ Ajouter une Résérvation
</Button>
      <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>N° Résérvations</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Client</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Voiture</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Date Début</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Date Fin</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Prix</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Statut</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }} colSpan={3} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reservations && reservations.map((data) => (
              <TableRow key={data.id} hover>
                <TableCell>{data.id}</TableCell>
                <TableCell>{data.client?.nom ?? "—"} {data.client?.prenom ?? "—"}</TableCell>
                <TableCell>{data.voiture.marque.nom}</TableCell>
                <TableCell>{data.date_debut}</TableCell>
                <TableCell>{data.date_fin}</TableCell>
                <TableCell>{data.prix_total} MAD</TableCell>
                <TableCell>{getStatutChip(data.statut)}</TableCell>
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
                  <IconButton color="error" onClick={() => deleteReservation(data.id)}>
                    <Delete />
                  </IconButton>
               
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  )
}
