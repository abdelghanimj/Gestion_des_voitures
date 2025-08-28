import './App.css';
import EditVoiture from './voitures/edit';
import List from './voitures/list';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// 👉 Import MUI
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Details from './voitures/Details';
import ShowVoiture from './voitures/Details';
import CreateVoiture from './voitures/add';
import Client from './client/list';
import Dashboard from './accueil/dashboard';
import CreateClient from './client/CreateClient';
import ShowClient from './client/ShowClient';
import EditClient from './client/EditClient';
import ListReservations from './reservations/list';
import CreateReservation from './reservations/CreateReservation';
import { Logout } from '@mui/icons-material';
import Login from './authentification/Login';
import Register from './authentification/Register';

import axios from 'axios';
import GuestRoute from './authentification/GuestRoute';
import PrivateRoute from './authentification/PrivateRouter';

function App() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      await axios.post("http://127.0.0.1:8000/api/logout", {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // 🔹 Supprimer le token
      localStorage.removeItem("token");

      // 🔹 Rediriger vers login
      navigate("/");
    } catch (err) {
      console.error("Erreur logout:", err.response?.data || err.message);
    }
  };

  return (
    <>
      {/* --- Barre de navigation Material UI --- */}
      <AppBar position="static" sx={{ mb: 4 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🚗 Gestion des Voitures
          </Typography>
          <Button color="inherit" component={Link} to="/dashboard">
            Accueil
          </Button>
          <Button color="inherit" component={Link} to="/voitures">
            Voitures
          </Button>
          <Button color="inherit" component={Link} to="/clients">
            Clients
          </Button>
          <Button color="inherit" component={Link} to="/reservations">
            Résérvations
          </Button>
          <Button color="inherit" onClick={handleLogout}>
            <Logout /> Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      {/* --- Contenu principal --- */}
      <Container>
        <Routes>
          <Route path="/" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/voitures" element={<PrivateRoute><List /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><EditVoiture /></PrivateRoute>} />
          <Route path="/clients" element={<PrivateRoute><Client /></PrivateRoute>} />
          <Route path="/voitures/:id" element={<PrivateRoute><ShowVoiture /></PrivateRoute>} />
          <Route path="/addvoiture" element={<PrivateRoute><CreateVoiture /></PrivateRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
          <Route path="/editClient/:id" element={<PrivateRoute><EditClient /></PrivateRoute>} />
          <Route path="/Clients/:id" element={<PrivateRoute><ShowClient /></PrivateRoute>} />
          <Route path="/addClient" element={<PrivateRoute><CreateClient /></PrivateRoute>} />
          <Route path="/addReservation" element={<PrivateRoute><CreateReservation /></PrivateRoute>} />
          <Route path="/reservations" element={<PrivateRoute><ListReservations /></PrivateRoute>} />
        </Routes>
      </Container>
    </>
  );
}

// ⚠️ useNavigate doit être utilisé dans un composant enfant de <Router>
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
