import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './pages/Dashboard';
import { isAuthenticated, removeToken } from './utils/auth';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(isAuthenticated());

  const handleLoginSuccess = () => {
    setAuthenticated(true);
  };

  const handleLogout = () => {
    removeToken();
    setAuthenticated(false);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              !authenticated ? 
                <Login onLoginSuccess={handleLoginSuccess} /> : 
                <Navigate to="/dashboard" />
            } 
          />
          <Route 
            path="/register" 
            element={
              !authenticated ? 
                <Register /> : 
                <Navigate to="/dashboard" />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              authenticated ? 
                <Dashboard onLogout={handleLogout} /> : 
                <Navigate to="/" />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;