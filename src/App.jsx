import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import UserManager from './pages/UserManager';
import EventManager from './pages/EventManager';
import VolunteerView from './pages/VolunteerView';
import ScanPage from './pages/ScanPage';
import RolePages from './pages/RolePages';
import QRGenerator from './pages/QRGenerator';
import RolePages2 from './pages/RolePages2';
import Login from './pages/Login';
import Register from './pages/Register'; // ✅ correct import

// ✅ Protected route wrapper
const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* ✅ this was broken before */}

        {/* ✅ Protected Routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<UserManager />} />
          <Route path="events" element={<EventManager />} />
          <Route path="volunteers" element={<VolunteerView />} />
          <Route path="scan" element={<ScanPage />} />
          <Route path="roles" element={<RolePages />} />
          <Route path="roles2" element={<RolePages2 />} />
          <Route path="qr-generator" element={<QRGenerator />} />
        </Route>

        {/* ✅ Catch-all route */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
