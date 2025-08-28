import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function Edit() {
const [voiture, setVoitures] = useState([]);
const navigate=useNavigate();

const{id}=useParams();
  // Charger les données existantes
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/voitures/${id}`)
      .then(res => setVoitures(res.data))
      .catch(err => console.error(err));
  }, []);

   const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setVoitures(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };
const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://127.0.0.1:8000/api/voitures/${id}`, voiture)
      .then(res => {
        alert("Voiture mise à jour avec succès !");
       console.log(res)
      })
      .catch(err => console.error(err));
      navigate('/voitures')
  };
  return (
    <div className="modal">
     
      <form className="edit-form" onSubmit={handleSubmit}>
        <h2>Modifier la voiture</h2>

        <label>Modèle</label>
        <input type="text" name="modele" value={voiture.modele}  onChange={handleChange}  required />

        <label>Année</label>
        <input type="number" name="annee" value={voiture.annee}   onChange={handleChange}  required />

        <label>Couleur</label>
        <input type="text" name="couleur" value={voiture.couleur}   onChange={handleChange}  required />

        <label>Prix</label>
        <input type="number" name="prix" value={voiture.prix}   onChange={handleChange}  required />

        <label>
          <input type="checkbox" name="disponible" checked={voiture.disponible}  onChange={handleChange}  />
          Disponible
        </label>

        <div className="buttons">
          <button type="submit">Enregistrer</button>
          <button type="button"  className="cancel">Annuler</button>
        </div>
      </form>
    </div>
  );
}

export default Edit;
