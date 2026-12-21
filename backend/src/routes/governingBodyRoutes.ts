
import express from "express";

import upload from "../middleware/uploadMiddleware";

import {
  saveGoverningBody,
  getGoverningBody,
  updateGoverningBody,
  deleteGoverningBody
} from "../controllers/governingBodyController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// ================= GET ALL MEMBERS =================

router.get(
  "/",
  getGoverningBody
);

// ================= AUTHENTICATION =================

router.use(authMiddleware);

// ================= SAVE MEMBER =================

router.post(
  "/",
  upload.single("photo"),
  saveGoverningBody
);

// ================= UPDATE MEMBER =================

router.put(
  "/:id",
  upload.single("photo"),
  updateGoverningBody
);

// ================= DELETE MEMBER =================

router.delete(
  "/:id",
  deleteGoverningBody
);

export default router;
