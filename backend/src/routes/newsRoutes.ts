import express from "express";
import multer from "multer";

import {
  saveNews,
  getNews,
  getNewsById,
  updateNews,
  deleteNews,
} from "../controllers/newsController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getNews);

router.get("/:id", getNewsById);

router.use(authMiddleware);

const storage = multer.memoryStorage();

const upload = multer({
  storage,
});

// SAVE NEWS
router.post(
  "/",
  upload.single("bannerImage"),
  saveNews
);

// UPDATE NEWS
router.put(
  "/:id",
  upload.single("bannerImage"),
  updateNews
);

// DELETE NEWS
router.delete(
  "/:id",
  deleteNews
);

export default router;