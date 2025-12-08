import express from "express";
import {
  authenticate,
  requireEnrollment,
  AuthRequest,
} from "../middleware/auth";
import Post from "../models/Post";

const router = express.Router();

// Get Program Materials
router.get("/materials", authenticate, requireEnrollment, (req, res) => {
  // In a real app, this might fetch from a CMS or database
  res.json({
    modules: [
      {
        id: 1,
        title: "Module 1: The Foundation",
        url: "/content/module-1.pdf",
      },
      {
        id: 2,
        title: "Module 2: Leadership Mindset",
        url: "/content/module-2.video",
      },
      {
        id: 3,
        title: "Module 3: Strategic Vision",
        url: "/content/module-3.pdf",
      },
    ],
  });
});

// Get Community Posts
router.get("/posts", authenticate, requireEnrollment, async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("userId", "name profile")
      .limit(50);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// Create Community Post
router.post(
  "/posts",
  authenticate,
  requireEnrollment,
  async (req: AuthRequest, res) => {
    try {
      const { content } = req.body;
      if (!content) {
        return res.status(400).json({ error: "Content is required" });
      }

      const post = new Post({
        userId: req.user!._id,
        content,
      });
      await post.save();

      // Populate user info for immediate display
      await post.populate("userId", "name profile");

      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to create post" });
    }
  }
);

export default router;
