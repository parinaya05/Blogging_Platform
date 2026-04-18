import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();
  
  // 1. Check for Admin (Hardcoded)
  if (email === "admin@blog.com" && password === "admin123") {
    setUser({ name: "Admin", role: "admin" });
    navigate('/admin');
    return;
  }

  // 2. Check for Registered Author in LocalStorage
  const savedUser = JSON.parse(localStorage.getItem('registeredUser'));

  if (savedUser && email === savedUser.email && password === savedUser.password) {
    setUser(savedUser);
    navigate('/dashboard');
  } else {
    alert("Invalid Credentials! Did you sign up first?");
  }
};

  return (
    <div className="full-content">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <input type="email" placeholder="Email Address" onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="btn-primary">Sign In</button>
        </form>
      </div>
    </div>
  );
};
export default Login;