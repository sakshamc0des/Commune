import Post from "../models/post.model.js";
import cloudinary from "../lib/cloudinary.js";
import User from "../models/user.model.js";
import Notification from "../models/notification.model.js";
import mongoose from "mongoose"; // Ensure mongoose is imported for ObjectId validation

// Helper function to handle authentication errors
const handleAuthError = (res) => {
  return res.status(401).json({ message: "User not authenticated" });
};

// Get Feed Posts
export const getFeedPosts = async (req, res) => {
  try {
    if (!req.user) {
      return handleAuthError(res);
    }

    const posts = await Post.find({
      author: { $in: [...req.user.connections, req.user._id] }
    })
      .populate("author", "fullName userName profilePicture headline")
      .populate("comments.user", "fullName profilePicture")
      .sort({ createdAt: -1 });

    if (posts.length === 0) {
      return res.status(404).json({ message: "No posts found" });
    }

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error in getFeedPosts:", error);
    res.status(500).json({ message: "Failed to fetch feed posts" });
  }
};

// Create Post
export const createPost = async (req, res) => {
  try {
    const { content, image } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    let newPost;
    if (image) {
      const imgResult = await cloudinary.uploader.upload(image);
      newPost = new Post({
        author: req.user._id,
        content,
        image: imgResult.secure_url,
      });
    } else {
      newPost = new Post({
        author: req.user._id,
        content,
      });
    }
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error in createPost:", error);
    res.status(500).json({ message: "Failed to create post" });
  }
};

// Get Suggested Users
export const getSuggestedUsers = async (req, res) => {
  try {
    if (!req.user) {
      return handleAuthError(res);
    }

    const suggestedUsers = await User.find({ _id: { $ne: req.user._id } })
      .limit(10);

    res.status(200).json(suggestedUsers);
  } catch (error) {
    console.error("Error in getSuggestedUsers:", error);
    res.status(500).json({ message: "Failed to fetch suggested users" });
  }
};

// Delete Post
export const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Unauthorized to delete this post" });
    }

    if (post.image) {
      await cloudinary.uploader.destroy(post.image.split("/").pop().split(".")[0]);
    }

    await Post.findByIdAndDelete(postId);
    res.status(209).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error in deletePost:", error);
    res.status(500).json({ message: "Failed to delete post" });
  }
};

// Get Post by ID
export const getPostById = async (req, res) => {
  try {
    const postId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }

    const post = await Post.findById(postId)
      .populate("author", "fullName userName profilePicture headline")
      .populate("comments.user", "fullName profilePicture userName headline");

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(post);
  } catch (error) {
    console.error("Error in getPostById:", error);
    res.status(500).json({ message: "Failed to fetch post" });
  }
};

// Create Comment
export const createComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Comment content is required" });
    }

    const post = await Post.findByIdAndUpdate(
      postId,
      {
        $push: { comments: { user: req.user._id, content } },
      },
      { new: true }
    ).populate("author", "fullName email userName headline profilePicture");

    if (post.author.toString() !== req.user._id.toString()) {
      const newNotification = new Notification({
        recipient: post.author,
        type: "comment",
        relatedUser: req.user._id,
        relatedPost: postId,
      });
      await newNotification.save();

      try {
        const postUrl = process.env.CLIENT_URL + "/POST/" + postId;
        await sendCommentNotificationEmail(post.author.email, post.author.name, req.user.name, postUrl, content);
      } catch (emailError) {
        console.log("Error in sending comment notification email:", emailError);
      }
    }

    res.status(200).json(post);
  } catch (error) {
    console.error("Error in createComment:", error);
    res.status(500).json({ message: "Failed to create comment" });
  }
};

// Like Post
export const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.likes.includes(userId)) {
      post.likes = post.likes.filter(id => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);

      if (post.author.toString() !== userId.toString()) {
        const newNotification = new Notification({
          recipient: post.author,
          type: "like",
          relatedUser: userId,
          relatedPost: postId,
        });
        await newNotification.save();
      }
    }

    await post.save();
    res.status(200).json(post);
  } catch (error) {
    console.error("Error in likePost:", error);
    res.status(500).json({ message: "Failed to like post" });
  }
};
