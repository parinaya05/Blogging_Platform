import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = ({ user, setUser }) => {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <h2 style={{color: '#818cf8', marginBottom: '2rem'}}>BloggerPro</h2>
      
      <div style={{background: '#1e293b', padding: '15px', borderRadius: '12px', marginBottom: '2rem'}}>
        <p style={{fontSize: '0.8rem', color: '#94a3b8'}}>Logged in as:</p>
        <p style={{fontWeight: 'bold'}}>{user.name} ({user.role})</p>
      </div>

      <nav style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
        <NavLink to="/" className="nav-link">🏠 Home Feed</NavLink>
        {user.role === 'author' && <NavLink to="/dashboard" className="nav-link">✍️ Create Post</NavLink>}
        {user.role === 'admin' && <NavLink to="/admin" className="nav-link">🛡️ Admin Panel</NavLink>}
      </nav>

      <button 
        onClick={() => {setUser(null); navigate('/login');}} 
        style={{marginTop: 'auto', background: 'none', border: '1px solid #ef4444', color: '#ef4444', padding: '10px', borderRadius: '8px', cursor: 'pointer'}}
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;