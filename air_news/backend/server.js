require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const Post = require("./models/Post");

const app = express();
app.use(cors());
app.use(express.json());

// Images serve karne ke liye (/images/filename.jpg)
app.use("/images", express.static(path.join(__dirname, "public/images")));

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Image Upload Setup (Multer)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "public/images"),
    filename: (req, file, cb) =>
        cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname))
});
const upload = multer({ storage });

// 1. GET All Posts (supports ?category=..., ?type=..., ?isTrending=true)
app.get("/posts", async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) filter.category = req.query.category;
        if (req.query.type) filter.type = req.query.type;
        if (req.query.isTrending) filter.isTrending = req.query.isTrending === "true";

        const posts = await Post.find(filter).sort({ id: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. GET Single Post by numeric id
app.get("/posts/:id", async (req, res) => {
    try {
        const post = await Post.findOne({ id: Number(req.params.id) });
        if (!post) return res.status(404).json({ message: "Post not found" });
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. POST Create New Campus News/Notice (with optional image)
app.post("/posts", upload.single("image"), async (req, res) => {
    try {
        const lastPost = await Post.findOne().sort({ id: -1 });
        const nextId = lastPost ? lastPost.id + 1 : 1;

        const now = new Date();
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        const newPost = new Post({
            id: nextId,
            type: req.body.type || "news",
            heading: req.body.heading,
            subHeading: req.body.subHeading,
            description: req.body.description,
            image: req.file ? `/images/${req.file.filename}` : req.body.image || "",
            category: req.body.category,
            isTrending: req.body.isTrending === "true" || req.body.isTrending === true,
            isLocal: req.body.isLocal === "true" || req.body.isLocal === true,
            likes: 0,
            comments: [],
            uploadedDate: req.body.uploadedDate || now.toISOString().split("T")[0],
            uploadedTime: req.body.uploadedTime || now.toTimeString().slice(0, 5),
            day: req.body.day || days[now.getDay()],
            status: "active"
        });

        await newPost.save();
        res.status(201).json(newPost);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 4. PATCH Update Post (Likes, Comments, Status)
app.patch("/posts/:id", async (req, res) => {
    try {
        const updated = await Post.findOneAndUpdate(
            { id: Number(req.params.id) },
            { $set: req.body },
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 5. DELETE Post
app.delete("/posts/:id", async (req, res) => {
    try {
        await Post.findOneAndDelete({ id: Number(req.params.id) });
        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));