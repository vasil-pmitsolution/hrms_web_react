import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication status
    const isAuthenticated = () => {
      return localStorage.getItem('token') !== null;
    };

    // Simulate splash delay then navigate based on auth status
    const timer = setTimeout(() => {
      if (isAuthenticated()) {
        navigate('/landing');
      } else {
        navigate('/login');
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--splash-gradient)',
      color: 'white',
      fontSize: '32px',
      fontWeight: 'bold',
      flexDirection: 'column'
    }}>
      <div>HRMS APP</div>
      <div style={{ fontSize: '16px', fontWeight: 'normal', marginTop: '10px' }}>Loading...</div>
    </div>
  );
};

export default SplashScreen;
