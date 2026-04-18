const Post = require('../models/Post');

// Create Post (Experiment 4)
exports.createPost = async (req, res) => {
    try {
        const { title, content, category, authorId } = req.body;
        const post = new Post({ title, content, category, author: authorId });
        await post.save();
        res.status(201).json({ message: "Post Created Successfully", post });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get All Posts with Author Name (Experiment 4)
exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'name');
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Post (Experiment 4)
exports.deletePost = async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Post Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin Approves a Post (Experiment 6)
exports.approvePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const updatedPost = await Post.findByIdAndUpdate(
            postId,
            { status: 'approved' },
            { new: true }
        );
        res.status(200).json({ message: "Post approved by Admin", updatedPost });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Advanced Query Logic (Experiment 7)
exports.getBlogStats = async (req, res) => {
    try {
        const total = await Post.countDocuments();
        const processedPosts = await Post.find()
            .sort({ title: 1 })
            .limit(2);
        res.status(200).json({
            totalPosts: total,
            results: processedPosts
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};