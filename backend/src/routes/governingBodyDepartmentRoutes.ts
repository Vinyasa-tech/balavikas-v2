import express from "express";

import {
  saveDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../controllers/governingBodyDepartmentController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// ================= Get All Departments =================

router.get(
  "/",
  getDepartments
);

// ================= Get Department By Id =================

router.get(
  "/:id",
  getDepartmentById
);

router.use(authMiddleware);

// ================= Save Department =================

router.post(
  "/",
  saveDepartment
);

// ================= Update Department =================

router.put(
  "/:id",
  updateDepartment
);

// ================= Delete Department =================

router.delete(
  "/:id",
  deleteDepartment
);

export default router;