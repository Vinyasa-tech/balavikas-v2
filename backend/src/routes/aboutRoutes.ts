import express from "express";

import upload from "../middleware/uploadMiddleware";

import {
  saveAbout,
  updateAbout,
  getAbout,
  deleteAbout,
} from "../controllers/aboutController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// GET ABOUT
router.get("/", getAbout);

// Authentication for admin operations
router.use(authMiddleware);

// SAVE ABOUT
router.post(
  "/save",
  upload.single("photo"),
  saveAbout
);

// UPDATE ABOUT
router.put(
  "/update",
  upload.single("photo"),
  updateAbout
);

// DELETE ABOUT
router.delete("/delete", deleteAbout);

export default router;