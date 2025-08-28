import axios from "axios";

export const logout = async () => {
  try {
    const token = localStorage.getItem("token"); // récupère le token stocké
    await axios.post("http://127.0.0.1:8000/api/logout", {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    localStorage.removeItem("token"); // supprime le token du navigateur
    console.log("✅ Déconnexion réussie !");
  } catch (err) {
    console.error("❌ Erreur logout :", err.response?.data || err.message);
  }
};
