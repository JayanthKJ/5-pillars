import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, userType }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#181818',
        color: '#ffffff',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    );
  }

  if (!user || user.type !== userType) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#181818',
        color: '#ffffff',
        padding: '20px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#ff6b6b', marginBottom: '20px' }}>Access Denied</h1>
        <p style={{ fontSize: '18px', marginBottom: '30px' }}>
          You must be logged in as a {userType} to access this page.
        </p>
        <p style={{ color: '#888', marginBottom: '20px' }}>
          Please go back to the login page and authenticate with the correct credentials.
        </p>
        <button
          onClick={() => window.location.href = '/login'}
          style={{
            padding: '12px 24px',
            background: '#F8B742',
            color: '#191919',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;