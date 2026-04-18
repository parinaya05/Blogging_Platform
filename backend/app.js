const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ===== Fake Role Middleware =====
app.use((req, res, next) => {
  req.user = {
    role: req.headers.role || "author" // switch via frontend
  };
  next();
});

// ===== In-Memory DB (no mongoose needed) =====
let blogs = [];

// ===== Middleware =====
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admin only" });
  }
  next();
};

const isAuthor = (req, res, next) => {
  if (req.user.role !== "author") {
    return res.status(403).json({ msg: "Author only" });
  }
  next();
};

// ===== ROUTES =====

// Create Blog (Author)
app.post("/blogs", isAuthor, (req, res) => {
  const blog = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    status: "pending"
  };
  blogs.push(blog);
  res.json(blog);
});

// Get Approved Blogs (Public)
app.get("/blogs", (req, res) => {
  const approved = blogs.filter(b => b.status === "approved");
  res.json(approved);
});

// Get All Blogs (Admin)
app.get("/admin/blogs", isAdmin, (req, res) => {
  res.json(blogs);
});

// Approve Blog (Admin)
app.put("/blogs/:id/approve", isAdmin, (req, res) => {
  const blog = blogs.find(b => b.id == req.params.id);
  if (blog) {
    blog.status = "approved";
    res.json(blog);
  } else {
    res.status(404).json({ msg: "Not found" });
  }
});

// Delete Blog
app.delete("/blogs/:id", (req, res) => {
  blogs = blogs.filter(b => b.id != req.params.id);
  res.json({ msg: "Deleted" });
});

// ===== START SERVER =====
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});