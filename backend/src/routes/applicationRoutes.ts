
import express from "express";

import {
  saveApplication,
  getApplications,
  updateApplicationStatus,
  getDashboardCounts,
  getMonthlyApplications,
  getCourseWiseStats,
  getRecentApplications,
  deleteApplication,
} from "../controllers/applicationController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// Public school admission form submission
router.post("/", saveApplication);

// Protect administrative application endpoints
router.use(authMiddleware);

router.delete("/:id", deleteApplication);
router.get("/", getApplications);

router.put("/status/:id", updateApplicationStatus);

router.get("/dashboard-counts", getDashboardCounts);

router.get("/course-wise-stats", getCourseWiseStats);

router.get("/monthly-applications", getMonthlyApplications);

router.get("/recent-applications", getRecentApplications);

export default router;
