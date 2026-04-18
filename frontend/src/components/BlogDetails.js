import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BlogDetails = () => {
  const { id } = useParams(); // Gets the ID from the URL
  const navigate = useNavigate();

  // Mock data for display
  const blog = {
    title: "Example Blog Post",
    author: "Parinaya",
    content: "This is the full text of the blog. It covers everything from the introduction to the conclusion in great detail. Users can read this comfortably in this clean UI.",
    date: "April 18, 2026"
  };

  return (
    <div className="card" style={{maxWidth: '800px', margin: 'auto'}}>
      <button onClick={() => navigate(-1)} style={{marginBottom: '20px', background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer'}}>← Back to Feed</button>
      <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>{blog.title}</h1>
      <p style={{color: '#64748b', marginBottom: '2rem'}}>By <b>{blog.author}</b> on {blog.date}</p>
      <div style={{lineHeight: '1.8', fontSize: '1.1rem'}}>
        {blog.content}
      </div>
    </div>
  );
};

export default BlogDetails;