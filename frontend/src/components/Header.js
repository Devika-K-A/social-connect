import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BoltIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-brand">
          <a href="/" className="header-logo">
            <BoltIcon style={{ width: 24, height: 24 }} />
            <span>Social Connect</span>
          </a>
        </div>

        {user && (
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="user-profile" style={{ display: 'flex', alignItems: 'center' }}>
              <div className="user-avatar" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt={user.full_name} />
                ) : (
                  <span>{getInitials(user.full_name || 'U')}</span>
                )}
              </div>
              <span style={{ fontWeight: 500, fontSize: '0.9rem', marginRight: '1rem' }}>{user.full_name?.split(' ')[0]}</span>
            </div>

            <button onClick={logout} className="btn btn-ghost" title="Sign Out">
              <ArrowRightOnRectangleIcon style={{ width: 20, height: 20 }} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;