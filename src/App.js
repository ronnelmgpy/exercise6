import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useThemeStore from './store/themeStore';
import useUserStore from './store/userStore';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountSetupPage from './pages/AccountSetupPage';
import HomePage from './pages/HomePage';
import './styles/App.css';

function App() {
  const theme = useThemeStore((state) => state.theme);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  useEffect(() => {
    // Apply theme to document
    document.body.className = theme;
  }, [theme]);

  return (
    <Router>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/account-setup"
          element={
            <ProtectedRoute requireSetup={true}>
              <AccountSetupPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        {/* Redirect to login by default */}
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />}
        />

        {/* Catch all unused routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
