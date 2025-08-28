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


export default function Client() {
  const[client,setClient]=useState([])
  useEffect(()=>{
     axios.get('http://localhost:8000/api/clients').then((res)=>setClient(res.data))
  },[])
  const deleteClient=(id)=>{
     if (!window.confirm("Voulez-vous vraiment supprimer cette client ?")) return;
        axios.delete(`http://localhost:8000/api/clients/${id}`) .then(res => {
        alert(res.data.message);
        setClient(client.filter(v => v.id !== id));
      })
      .catch(err => console.error(err));;
  }
  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
        🚗 Gestion des Clients
      </Typography>
      <Button
  component={Link}
  to="/addClient"
  variant="contained"
  color="primary"
  sx={{ mb: 2 }}
>
  ➕ Ajouter un Client
</Button>
      <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>N° Client</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Nom</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Prénom</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Téléphone</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Adresse</TableCell>
            
              <TableCell sx={{ color: "white", fontWeight: "bold" }} colSpan={3} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {client && client.map((data) => (
              <TableRow key={data.id} hover>
                <TableCell>{data.id}</TableCell>
                <TableCell>{data.nom ?? "—"}</TableCell>
                <TableCell>{data.prenom}</TableCell>
                <TableCell>{data.email}</TableCell>
                <TableCell>{data.telephone}</TableCell>
                <TableCell>{data.adresse} </TableCell>
                
                <TableCell align="center">
                  <Link to={`/editClient/${data.id}`} style={{ textDecoration: "none" }}>
                    <IconButton color="primary" >
                      <Edit />
                    </IconButton>
                  </Link>
                </TableCell>
                <TableCell align="center">
                <Link to={`/clients/${data.id}`} style={{ textDecoration: "none" }}>
  <IconButton color="info" aria-label="Voir détails">
    <Visibility />
  </IconButton>
</Link>

                </TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={()=>deleteClient(data.id)} >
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
