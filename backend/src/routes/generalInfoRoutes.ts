
import { Router } from "express";

import {
  getGeneralInfo,
  saveGeneralInfo,
  deleteGeneralInfo,
} from "../controllers/generalInfoController";

const router = Router();

router.get("/", getGeneralInfo);
router.post("/", saveGeneralInfo);
router.put("/", saveGeneralInfo);
router.delete("/", deleteGeneralInfo);

export default router;
