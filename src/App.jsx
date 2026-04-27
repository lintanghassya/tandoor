import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPengguna from "./pages/admin/AdminPengguna";
import AdminPeralatan from "./pages/admin/AdminPeralatan";
import AdminAnalitik from "./pages/admin/AdminAnalitik";
import Home from "./pages/Home";
import Equipment from "./pages/Equipment";
import AdminDelivery from './pages/Admin/AdminDelivery'; // Sesuaikan path-nya

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-pengguna" element={<AdminPengguna />} />
        <Route path="/admin-delivery" element={<AdminDelivery />} />
        <Route path="/admin-peralatan" element={<AdminPeralatan />} />
        <Route path="/admin-analitik" element={<AdminAnalitik />} />
        <Route path="/home" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
      </Routes>
    </Router>
  );
}

export default App;