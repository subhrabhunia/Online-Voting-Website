// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar/Navbar';

// Auth Pages
import Login from './components/Loginpage/Login.jsx';
import Register from './components/Register/Register.jsx';

// Admin Pages
import AdminDashboard from './components/AdminDashboard/AdminDashboard.jsx';
import CreateElection from './components/CreateElection/CreateElection.jsx';
import ElectionList from './components/ElectionList/ElectionList.jsx';

// Voter Pages
import Vote from './components/Vote/Vote.jsx';
import Home from './components/pages/Home.jsx';
import Results from './components/pages/Results.jsx';

// Styles
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="content-wrapper">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/create-election" element={<CreateElection />} />
            <Route path="/elections" element={<ElectionList />} />

            {/* Voter Routes */}
            <Route path="/vote/:electionId" element={<Vote />} />
            <Route path="/results/:electionId" element={<Results />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
