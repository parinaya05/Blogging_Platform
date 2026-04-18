import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = ({ posts }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-wrapper">
      <section className="hero">
        <h1 className="hero-title">Discover Great Stories</h1>
        <p className="hero-subtitle">The latest insights from the BloggerPro community.</p>
        
        {/* INTERACTIVE SEARCH BAR */}
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search blogs by title..." 
            className="search-input"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <div className="feed-grid">
        {filteredPosts.map(blog => (
          <div key={blog.id} className="blog-card">
            <div className="card-badge">{blog.category || 'General'}</div>
            <div className="card-body">
              <h2>{blog.title}</h2>
              <p>{blog.content.substring(0, 100)}...</p>
              <div className="card-footer">
                <span>👤 {blog.author}</span>
                <Link to={`/blog/${blog.id}`} className="read-more">Read Full →</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;