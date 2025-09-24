import express from "express";
import { addPost, deletePost, getPost, getPosts, testPost, updatePost } from "../controller/posts.js";

// Creating a new router instance
const router = express.Router();

// Defining a new route on this router for the GET HTTP method for the '/test' endpoint
// When the '/test' endpoint is reached, testPost function will execute
router.get("/test", testPost);

// Define routes for various HTTP methods and their corresponding functions
router.get("/", getPosts); // Get all posts
router.get("/:id", getPost); // Get a specific post by its ID
router.post("/", addPost); // Add a new post
router.delete("/:id", deletePost); // Delete a post by its ID
router.put("/:id", updatePost); // Update a post by its ID

// Exporting this router module so that it can be used elsewhere in the application
export default router;
