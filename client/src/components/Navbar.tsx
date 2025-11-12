import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🏎️ Racing Predictions
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/pit-stop" 
              className={location.pathname === '/pit-stop' ? 'active' : ''}
            >
              Pit Stop
            </Link>
          </li>
          <li>
            <Link 
              to="/compound" 
              className={location.pathname === '/compound' ? 'active' : ''}
            >
              Compound
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

