import express from "express";

import {
  saveDocumentsInformation,
  getDocumentsInformation,
  getDocumentsInformationFile,
  updateDocumentsInformation,
  deleteDocumentsInformation,
} from "../controllers/documentsInformationController";

import documentsInformationUpload from "../middleware/uploadMiddleware";
import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// GET all documents
router.get("/", getDocumentsInformation);

// OPEN PDF - public route
router.get("/file", getDocumentsInformationFile);

// Protect document-management endpoints
router.use(authMiddleware);

// SAVE document
router.post(
  "/",
  documentsInformationUpload.single("document"),
  saveDocumentsInformation
);

// UPDATE document
router.put(
  "/:id",
  documentsInformationUpload.single("document"),
  updateDocumentsInformation
);

// DELETE document
router.delete("/:id", deleteDocumentsInformation);

export default router;