import express from "express";

import {
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
} from "../controllers/classController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", getClasses);
router.get("/:id", getClassById);

// Protected routes
router.use(authMiddleware);

router.post("/add", createClass);
router.put("/:id", updateClass);
router.delete("/:id", deleteClass);

export default router;