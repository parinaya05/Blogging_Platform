import React from 'react';

const AdminDashboard = ({ posts, updateStatus }) => {
  return (
    <div className="card">
      <h1>Admin Moderation</h1>
      {posts.length === 0 ? <p>No posts waiting for approval.</p> : (
        <table>
          <thead>
            <tr><th>Title</th><th>Author</th><th>Action</th></tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.author}</td>
                <td>
                  <button className="btn-approve" onClick={() => updateStatus(p.id, 'approved')}>Accept</button>
                  <button className="btn-reject" onClick={() => updateStatus(p.id, 'rejected')}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
export default AdminDashboard;