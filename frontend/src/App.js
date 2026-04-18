import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import Sidebar from './components/Sidebar';
import BlogDetails from './components/BlogDetails';
import './App.css';
import Signup from './components/Signup';

function App() {
  const [user, setUser] = useState(null);
  
  // Shared state: All posts live here
  const [allPosts, setAllPosts] = useState([
    { id: 1, title: "Initial Post", content: "Welcome!", author: "System", status: "approved" }
  ]);

  // Function to add a new post (Used by Author)
  const addPost = (newPost) => {
    setAllPosts([...allPosts, { ...newPost, id: Date.now() }]);
  };

  // Function to update status (Used by Admin)
  const updateStatus = (id, newStatus) => {
    setAllPosts(allPosts.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  return (
    <Router>
      <div className="app-shell">
        {user && <Sidebar user={user} setUser={setUser} />}
        <main className={user ? "main-content" : "full-content"}>
          <Routes>
            <Route path="/" element={<Home posts={allPosts.filter(p => p.status === 'approved')} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/blog/:id" element={<BlogDetails posts={allPosts} />} />
            
            <Route path="/dashboard" element={
              user?.role === 'author' ? <Dashboard addPost={addPost} posts={allPosts.filter(p => p.author === user.name)} /> : <Navigate to="/login" />
            } />
            
            <Route path="/admin" element={
              user?.role === 'admin' ? <AdminDashboard posts={allPosts.filter(p => p.status === 'pending')} updateStatus={updateStatus} /> : <Navigate to="/login" />
            } />
            <Route path="/signup" element={<Signup />} />
<Route path="/login" element={<Login setUser={setUser} />} />
            
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;