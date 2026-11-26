import express from "express";

import {
  saveYearResult,
  getYearResults,
  getYearResultById,
  updateYearResult,
  deleteYearResult,
} from "../controllers/yearResultController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// GET ALL RESULTS
router.get("/", getYearResults);

// GET RESULT BY ID
router.get("/:id", getYearResultById);

// PROTECT MANAGEMENT ROUTES
router.use(authMiddleware);

// SAVE RESULT
router.post("/", saveYearResult);

// UPDATE RESULT
router.put("/:id", updateYearResult);

// DELETE RESULT
router.delete("/:id", deleteYearResult);

export default router;