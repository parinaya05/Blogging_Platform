import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSignup = (e) => {
  e.preventDefault();
  
  // Save user to browser memory
  const newUser = { 
    name: formData.name, 
    email: formData.email, 
    password: formData.password, 
    role: 'author' 
  };
  
  localStorage.setItem('registeredUser', JSON.stringify(newUser));
  
  alert("Account created successfully! Now try logging in.");
  navigate('/login');
};

  return (
    <div className="full-content">
      <div className="auth-card">
        <h2>Create Author Account</h2>
        <form onSubmit={handleSignup} className="auth-form">
          <input type="text" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} required />
          <input type="email" placeholder="Email Address" onChange={e => setFormData({...formData, email: e.target.value})} required />
          <input type="password" placeholder="Create Password" onChange={e => setFormData({...formData, password: e.target.value})} required />
          <button type="submit" className="btn-primary">Create Account</button>
        </form>
      </div>
    </div>
  );
};
export default Signup;