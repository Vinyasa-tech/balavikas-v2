
import express from "express";

import upload from "../middleware/uploadMiddleware";
import authMiddleware from "../middleware/authMiddleware";

import {
  getHomeAbout,
  saveHomeAbout,
  updateHomeAbout,
  deleteHomeAbout,
} from "../controllers/homeAboutController";

const router = express.Router();

// Public GET
router.get("/", getHomeAbout);

// Admin routes
router.post(
  "/",
  authMiddleware,
  upload.single("school_photo"),
  saveHomeAbout
);

router.put(
  "/:id",
  authMiddleware,
  upload.single("school_photo"),
  updateHomeAbout
);

router.delete(
  "/:id",
  authMiddleware,
  deleteHomeAbout
);

export default router;
