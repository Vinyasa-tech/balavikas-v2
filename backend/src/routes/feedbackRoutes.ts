
import express from "express";

import {
  saveFeedback,
  getFeedback,
  deleteFeedback,
} from "../controllers/feedbackController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// Public route - Submit feedback
router.post("/", saveFeedback);

// Admin authentication
router.use(authMiddleware);

// Protected routes - Admin only
router.get("/", getFeedback);

router.delete("/:id", deleteFeedback);

export default router;
