import React from 'react';
import './Header.css';

const Header = ({ darkMode, toggleTheme, toggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <span className="hamburger-icon">☰</span>
        </button>
        <h1 className="page-title">Dashboard Overview</h1>
      </div>

      <div className="header-right">
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <span className="search-icon">🔍</span>
        </div>

        <button className="icon-button" title="Notifications">
          <span className="notification-badge">3</span>
          🔔
        </button>

        <button className="icon-button" onClick={toggleTheme} title="Toggle Theme">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default Header;
