// src/authentification/GuestRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "./auth";

const GuestRoute = ({ children }) => {
  return !isAuthenticated() ? children : <Navigate to="/dashboard" />;
};

export default GuestRoute;
