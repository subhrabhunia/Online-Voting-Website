import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to={user?.role === 'admin' ? '/admin' : '/home'}>🗳️Online Voting System</Link>
      </div>

      <ul className="nav-links">
        {!token && (
          <>
            <li><Link to="/" className={isActive('/') ? 'active' : ''}>Login</Link></li>
            <li><Link to="/register" className={isActive('/register') ? 'active' : ''}>Register</Link></li>
          </>
        )}

        {token && user?.role === 'admin' && (
          <>
            <li><Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Dashboard</Link></li>
            <li><Link to="/create-election" className={isActive('/create-election') ? 'active' : ''}>Create</Link></li>
            <li><Link to="/elections" className={isActive('/elections') ? 'active' : ''}>All Elections</Link></li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        )}

        {token && user?.role === 'user' && (
          <>
            <li><Link to="/home" className={isActive('/home') ? 'active' : ''}>Home</Link></li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
