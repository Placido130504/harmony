// src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Home from './client/Home';
import About from './client/About';
import Info from './client/Info';
import Contact from './client/Contact';
import './styles/style.css';
import { auth, db } from './firebase';
import Register from './client/pages/Register';
import Login from './client/pages/Login';
import PrivateRoute from './auth/PrivateRoute';

// 🔐 Logout Button Component
function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      console.log("🚪 Logged out");
      navigate("/login");
    } catch (err) {
      console.error("❌ Logout error:", err.message);
    }
  };

  return (
    <button className="logout-button" onClick={handleLogout}>
      Logout
    </button>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* 🔗 Navigation Bar */}
        <header>
          <nav className="navbar">
            <div className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/info?course=Guitar">Course Info</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </nav>
        </header>

        {/* 🚪 Logout Button (Outside Nav, Top-Right) */}
        <div className="logout-button-wrapper">
          <LogoutButton />
        </div>

        {/* 📦 Page Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/about"
            element={
              <PrivateRoute>
                <About />
              </PrivateRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <PrivateRoute>
                <Contact />
              </PrivateRoute>
            }
          />
          <Route
            path="/info"
            element={
              <PrivateRoute>
                <Info />
              </PrivateRoute>
            }
          />

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/register" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
