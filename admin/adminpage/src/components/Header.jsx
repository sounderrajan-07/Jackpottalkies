import React from 'react';
import '../App.css';

function Header({ setSidebarOpen }) {
  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="hamburger-btn icon-btn" 
          onClick={() => setSidebarOpen(prev => !prev)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <div className="header-right">
        <div className="search-bar">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" className="search-icon">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search here..." />
        </div>

        <div className="user-profile">
          <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="avatar" />
          <span className="username">Admin</span>
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
    </header>
  );
}

export default Header;
