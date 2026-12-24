
import type { Request, Response } from "express";

import {
  saveApplicationModel,
  getApplicationsModel,
  updateApplicationStatusModel,
  getDashboardCountsModel,
  getMonthlyApplicationsModel,
  getRecentApplicationsModel,
  getCourseWiseStatsModel,
  deleteApplicationModel,
} from "../models/applicationModel";

import { validateApplication } from "../schemas/applicationSchema";

const validStatuses = [
  "New",
  "Pending",
  "Under Review",
  "Approved",
  "Rejected",
];

export const saveApplication = (
  req: Request,
  res: Response
) => {
  const error = validateApplication(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  saveApplicationModel(req.body, (err: any, result: any) => {
    if (err) {
      console.error("MYSQL ERROR:", err);

      return res.status(500).json({
        message: "Failed to save application",
      });
    }

    return res.status(201).json({
      message: "Application Submitted",
      id: result.insertId,
    });
  });
};

export const getApplications = (
  _req: Request,
  res: Response
) => {
  getApplicationsModel((err: any, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Failed to retrieve applications",
      });
    }

    return res.json(result);
  });
};


export const updateApplicationStatus = (
  req: Request,
  res: Response
) => {
  const paramId = req.params.id;
  const { status } = req.body;

  // Ensure the ID is a single string
  if (typeof paramId !== "string") {
    return res.status(400).json({
      message: "Invalid application ID",
    });
  }

  const id: string = paramId;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({
      message: "Invalid application ID",
    });
  }

  if (
    typeof status !== "string" ||
    !validStatuses.includes(status)
  ) {
    return res.status(400).json({
      message: "Invalid application status",
    });
  }

  updateApplicationStatusModel(
    id,
    status,
    (err: any, result: any) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          message: "Failed to update application status",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Application not found",
        });
      }

      return res.json({
        message: "Application status updated successfully",
        id: Number(id),
        status,
      });
    }
  );
};


export const getDashboardCounts = (
  _req: Request,
  res: Response
) => {
  getDashboardCountsModel((err: any, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Failed to retrieve dashboard counts",
      });
    }

    return res.json(result[0]);
  });
};

export const getMonthlyApplications = (
  _req: Request,
  res: Response
) => {
  getMonthlyApplicationsModel((err: any, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Failed to retrieve monthly applications",
      });
    }

    return res.json(result);
  });
};

export const getCourseWiseStats = (
  _req: Request,
  res: Response
) => {
  getCourseWiseStatsModel((err: any, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Failed to retrieve class-wise statistics",
      });
    }

    return res.json(result);
  });
};

export const getRecentApplications = (
  _req: Request,
  res: Response
) => {
  getRecentApplicationsModel((err: any, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Failed to retrieve recent applications",
      });
    }

    return res.json(result);
  });
};

// ================= DELETE APPLICATION =================

export const deleteApplication = (
  req: Request,
  res: Response
) => {
  const paramId = req.params.id;

  // Validate ID type
  if (typeof paramId !== "string") {
    return res.status(400).json({
      message: "Invalid application ID",
    });
  }

  const id: string = paramId;

  // Validate ID format
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({
      message: "Invalid application ID",
    });
  }

  deleteApplicationModel(
    id,
    (err: any, result: any) => {
      if (err) {
        console.error("DELETE APPLICATION ERROR:", err);

        return res.status(500).json({
          message: "Failed to delete application",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Application not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Application deleted successfully",
        id: Number(id),
      });
    }
  );
};