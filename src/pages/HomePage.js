import React from 'react';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

const HomePage = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <p>Loading user data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="container">
        <div className="card">
          <div className="welcome-section">
            <h2>Welcome, {user.firstName} {user.lastName}!</h2>
            <p>You have successfully logged in</p>

            <div className="welcome-grid">
              <div className="info-card">
                <h3>👤</h3>
                <h3>Profile</h3>
                <p>{user.email}</p>
              </div>
              <div className="info-card">
                <h3>📧</h3>
                <h3>Email</h3>
                <p>{user.email}</p>
              </div>
            </div>

            {user.profilePhoto && (
              <div style={{ marginBottom: '20px' }}>
                <p style={{ marginBottom: '10px', fontWeight: '600' }}>Profile Photo:</p>
                <img
                  src={user.profilePhoto}
                  alt="User Profile"
                  className="preview-image"
                />
              </div>
            )}

            <div className="info-card" style={{ marginBottom: '20px' }}>
              <p>
                <strong>Account Details:</strong>
              </p>
              <p>Email: {user.email}</p>
              <p>Name: {user.firstName} {user.lastName}</p>
            </div>

            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
