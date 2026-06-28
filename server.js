const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock Database (Memory mein data save rakhne ke liye)
let posts = [
    {
        id: 1,
        username: "Astha",
        content: "Hello World! This is my first post on this new social media platform. 🚀",
        likes: 5,
        comments: ["Great project!", "Looks awesome!"]
    }
];

// 1. GET API: Saare posts lane ke liye
app.use('/api/posts', (req, res, next) => {
    if (req.method === 'GET') {
        return res.json(posts);
    }
    next();
});

// 2. POST API: Naya post share karne ke liye
app.use('/api/posts', (req, res, next) => {
    if (req.method === 'POST') {
        const { username, content } = req.body;
        if (!username || !content) {
            return res.status(400).json({ error: "Username and content are required" });
        }
        const newPost = {
            id: posts.length + 1,
            username,
            content,
            likes: 0,
            comments: []
        };
        posts.unshift(newPost); // Naya post sabse upar dikhane ke liye
        return res.json(newPost);
    }
    next();
});

// 3. POST API: Post ko Like karne ke liye
app.post('/api/posts/:id/like', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes += 1;
        res.json({ success: true, likes: post.likes });
    } else {
        res.status(404).json({ error: "Post not found" });
    }
});

// 4. POST API: Comment add karne ke liye
app.post('/api/posts/:id/comment', (req, res) => {
    const postId = parseInt(req.params.id);
    const { comment } = req.body;
    const post = posts.find(p => p.id === postId);
    if (post && comment) {
        post.comments.push(comment);
        res.json({ success: true, comments: post.comments });
    } else {
        res.status(404).json({ error: "Post or comment missing" });
    }
});

// Server Start
app.listen(PORT, () => {
    console.log(`Social Media Server running on http://localhost:${PORT}`);
});