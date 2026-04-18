const express = require('express');
const router = express.Router();
const { createPost, getAllPosts, deletePost, approvePost } = require('../Controllers/postController');

// Route to add a new post (Experiment 4)
router.post('/add', createPost);

// Route to get all posts (Experiment 4)
router.get('/all', getAllPosts);

// Route to delete a post (Experiment 4)
router.delete('/delete/:id', deletePost);

// Admin route to approve a post (Experiment 6)
router.put('/approve/:id', approvePost);

module.exports = router;