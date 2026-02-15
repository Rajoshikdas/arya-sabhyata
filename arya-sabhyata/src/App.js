import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminPortal from './components/AdminPortal';
import Landing from './components/Landing';
import Login from './components/Login';
import Engineering from './pages/Engineering';
import Management from './pages/Management';
import Placements from './pages/Placements';
import About from './pages/About';
import NotFound from './components/NotFound';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/engineering" element={<Engineering />} />
          <Route path="/management" element={<Management />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/about" element={<About />} />
          
          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminPortal />} />
          </Route>

          {/* Fallback 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
