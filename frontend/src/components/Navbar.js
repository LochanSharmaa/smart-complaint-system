import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const styles = {
    nav: {
      backgroundColor: '#2c3e50',
      padding: '12px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    brand: { color: '#fff', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' },
    links: { display: 'flex', gap: '16px', alignItems: 'center' },
    link: { color: '#ecf0f1', textDecoration: 'none', fontSize: '14px' },
    btn: {
      backgroundColor: '#e74c3c',
      color: '#fff',
      border: 'none',
      padding: '6px 14px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
    },
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🗂️ Complaint System</Link>
      <div style={styles.links}>
        {user ? (
          <>
            <Link to="/complaints" style={styles.link}>All Complaints</Link>
            <Link to="/complaints/new" style={styles.link}>New Complaint</Link>
            <Link to="/ai-analysis" style={styles.link}>AI Analysis</Link>
            <span style={{ color: '#bdc3c7', fontSize: '14px' }}>👤 {user.name}</span>
            <button style={styles.btn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
