import React, { useState } from 'react';

const Dashboard = ({ addPost, posts }) => {
  const [form, setForm] = useState({ title: '', content: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPost({ ...form, author: "Parinaya", status: 'pending' });
    setForm({ title: '', content: '' });
    alert("Post submitted to Admin for approval!");
  };

  return (
    <div className="card">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px'}}>
        <input value={form.title} placeholder="Title" onChange={e => setForm({...form, title: e.target.value})} required />
        <textarea value={form.content} placeholder="Content" rows="5" onChange={e => setForm({...form, content: e.target.value})} required />
        <button type="submit" className="btn-primary">Submit for Moderation</button>
      </form>

      <h3>My Submission History</h3>
      <div className="status-grid">
        {posts.map(p => (
          <div key={p.id} className="card small-card">
            <h4>{p.title}</h4>
            <span className={`badge status-${p.status}`}>{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Dashboard;