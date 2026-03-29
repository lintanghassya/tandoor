import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Halaman (Pastikan path dan huruf besar/kecilnya sesuai gambar folder)
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPengguna from "./pages/admin/AdminPengguna";
import AdminPeralatan from "./pages/admin/AdminPeralatan";
import AdminAnalitik from "./pages/admin/AdminAnalitik";
import Home from "./pages/Home";
import Equipment from "./pages/Equipment";

function App() {
  return (
    <Router>
      <Routes>
        {/* Supaya AdminDashboard muncul di awal saat aplikasi dibuka */}
        <Route path="/" element={<AdminDashboard />} />
        
        {/* Route lainnya tetap didaftarkan */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-pengguna" element={<AdminPengguna />} />
        <Route path="/admin-peralatan" element={<AdminPeralatan />} />
        <Route path="/admin-analitik" element={<AdminAnalitik />} />
        <Route path="/home" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
      </Routes>
    </Router>
  );
}

export default App;