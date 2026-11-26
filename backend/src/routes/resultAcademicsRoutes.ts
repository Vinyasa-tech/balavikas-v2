
import express from "express";

import upload from "../middleware/uploadMiddleware";

import {
  saveResultAcademics,
  getResultAcademics,
  getResultAcademicFile,
  updateResultAcademics,
  deleteResultAcademics,
} from "../controllers/resultAcademicsController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// PUBLIC: Get all result documents
router.get("/", getResultAcademics);

// PUBLIC: Open PDF from Linode
router.get("/file", getResultAcademicFile);

// ADMIN AUTHENTICATION
router.use(authMiddleware);

// SAVE
router.post(
  "/",
  upload.single("document"),
  saveResultAcademics
);

// UPDATE
router.put(
  "/:id",
  upload.single("document"),
  updateResultAcademics
);

// DELETE
router.delete(
  "/:id",
  deleteResultAcademics
);

export default router;
