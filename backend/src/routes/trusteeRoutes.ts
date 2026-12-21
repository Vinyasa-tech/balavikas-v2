
import express from "express";

import upload from "../middleware/uploadMiddleware";

import {
  saveTrustee,
  getTrustees,
  getTrusteeById,
  updateTrustee,
  deleteTrustee,
} from "../controllers/trusteeController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// GET ALL TRUSTEES
router.get("/", getTrustees);

// GET TRUSTEE BY ID
router.get("/:id", getTrusteeById);

// AUTHENTICATION
router.use(authMiddleware);

// SAVE TRUSTEE
router.post(
  "/",
  upload.single("trustees_photo"),
  saveTrustee
);

// UPDATE TRUSTEE
router.put(
  "/:id",
  upload.single("trustees_photo"),
  updateTrustee
);

// DELETE TRUSTEE
router.delete("/:id", deleteTrustee);

export default router;
