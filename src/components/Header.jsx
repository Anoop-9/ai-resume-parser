import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="premium-header">
      <div className="header-content">
        <div className="header-left">
          <img src="/logo.png" alt="AI Resume Parser" className="header-logo-img" />
          <div>
            <div className="header-title">AI Resume Parser</div>
            <div className="header-subtitle">Intelligent Analysis Hub</div>
          </div>

        </div>
        <div className="header-badge">
          <div className="pulse-dot"></div>
          Local Engine Active
        </div>

      </div>
    </header>
  );
};

export default Header;
