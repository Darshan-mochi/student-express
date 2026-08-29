import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './Button';
import './Navbar.css';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-container">
        <Link to={user ? "/home" : "/"} className="navbar-brand">
          <span className="brand-text">CampusCart</span>
        </Link>
        <div className="navbar-desktop-links">
          <ThemeToggle />
          
          {user ? (
            <>
              <Link to="/home" className="nav-link">Home</Link>
              <Link to="/items" className="nav-link">Browse</Link>
              <Link to="/saved" className="nav-link">Wishlist</Link>
              <Link to="/analytics" className="nav-link">Analytics</Link>
              <Link to="/chat" className="nav-link">Chat</Link>
              <Button variant="primary" size="sm" onClick={() => navigate('/post-item')}>+ Post Item</Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Button variant="primary" size="sm" onClick={() => navigate('/signup')}>Sign Up</Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="mobile-menu-toggle">
          <ThemeToggle />
          <button 
            className="hamburger-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-dropdown glass-panel">
          {user ? (
            <>
              <Link to="/home" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/items" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Browse</Link>
              <Link to="/saved" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Wishlist</Link>
              <Link to="/analytics" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Analytics</Link>
              <Link to="/chat" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Chat</Link>
              <Button variant="primary" style={{ width: '100%', marginBottom: '0.5rem' }} onClick={() => { navigate('/post-item'); setIsMobileMenuOpen(false); }}>+ Post Item</Button>
              <Button variant="outline" style={{ width: '100%' }} onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}>Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
              <Button variant="primary" style={{ width: '100%' }} onClick={() => { navigate('/signup'); setIsMobileMenuOpen(false); }}>Sign Up</Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
