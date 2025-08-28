import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";

export default function EditClient() {
      const navigate = useNavigate();
      const [client,setClient]=useState([]);
      const{id}=useParams();
    useEffect(()=>{
       axios.get(`http://localhost:8000/api/clients/${id}`).then((res)=>setClient(res.data))
    },[])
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
    axios.put('http://localhost:8000/api/clients',formData)
    navigate('/clients')
    
    
  
  }
  return (
    <div><Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          ➕ Ajouter un Client
        </Typography>
        

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
           
            name="nom"
            value={client.nom}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
        
          <TextField
            
            name="prenom"
            value={client.prenom}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            
            name="email"
            type="email"
            value={client.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
          
            name="telephone"
            value={client.telephone}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            
            name="adresse"
            type="text"
            value={client.adresse}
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
    </Container></div>
  )
}
