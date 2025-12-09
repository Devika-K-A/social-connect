import React from 'react';
import logo from '../logo.svg';

const LoadingSpinner = () => {
  return (
    <div className="loading-screen" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'var(--bg-main)',
      zIndex: 9999
    }}>
      <div className="loading-content" style={{ textAlign: 'center' }}>
        <img
          src={logo}
          className="App-logo"
          alt="logo"
          style={{
            height: '80px',
            marginBottom: '1rem',
            animation: 'pulse 2s infinite ease-in-out'
          }}
        />
        <h2 style={{
          color: 'var(--primary)',
          margin: 0,
          fontSize: '1.5rem',
          fontWeight: 600,
          background: 'linear-gradient(135deg, var(--primary) 0%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Social Connect
        </h2>
        <div style={{
          marginTop: '1.5rem',
          display: 'flex',
          gap: '0.5rem',
          justifyContent: 'center'
        }}>
          <div className="dot" style={{ width: 8, height: 8, background: 'var(--primary)', borderRadius: '50%', animation: 'bounce 0.6s infinite alternate' }}></div>
          <div className="dot" style={{ width: 8, height: 8, background: 'var(--primary)', borderRadius: '50%', animation: 'bounce 0.6s infinite alternate 0.2s' }}></div>
          <div className="dot" style={{ width: 8, height: 8, background: 'var(--primary)', borderRadius: '50%', animation: 'bounce 0.6s infinite alternate 0.4s' }}></div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes bounce {
          to { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;