import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/', icon: '🏠' },
    { label: 'Productions', path: '/productions', icon: '🎬' },
    { label: 'Upcoming Movies', path: '/upcoming', icon: '📅' },
    { label: 'Latest Releases', path: '/latest', icon: '▶️' },
    { label: 'Team Members', path: '/team', icon: '👥' },
    { label: 'Services', path: '/services', icon: '🛠️' },
    { label: 'Gallery', path: '/gallery', icon: '🖼️' },
    { label: 'Messages', path: '/messages', icon: '✉️' },
    { label: 'Testimonials', path: '/testimonials', icon: '💬' },
    { label: 'Settings', path: '/settings', icon: '⚙️' },
    { label: 'Profile', path: '/profile', icon: '👤' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} 
        onClick={() => setSidebarOpen(false)}
      ></div>

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <span className="logo-icon">🎥</span>
            <div className="logo-text">
              <h2>JACKPOTTAKIES</h2>
              <p>FILM PRODUCTION HOUSE</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <a href="#!" className="nav-item">
            <span className="nav-icon">🚪</span>
            <span className="nav-label">Logout</span>
          </a>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
