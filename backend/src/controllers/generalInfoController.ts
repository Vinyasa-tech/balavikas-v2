
import { Request, Response } from "express";

import {
  saveGeneralInfoModel,
  getGeneralInfoModel,
  updateGeneralInfoModel,
  deleteGeneralInfoModel,
} from "../models/generalInfoModel";

import { generalInfoSchema } from "../schemas/generalInfoSchema";

// GET GENERAL INFORMATION
export const getGeneralInfo = (
  _req: Request,
  res: Response
) => {
  getGeneralInfoModel((err: any, result: any) => {
    if (err) {
      console.error("Get General Info Error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch general information",
      });
    }

    return res.status(200).json({
      success: true,
      data: result?.length ? result[0] : null,
    });
  });
};

// SAVE OR UPDATE GENERAL INFORMATION
export const saveGeneralInfo = (
  req: Request,
  res: Response
) => {
  const validation = generalInfoSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const data = validation.data;

  getGeneralInfoModel((err: any, result: any) => {
    if (err) {
      console.error("Check General Info Error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to check general information",
      });
    }

    // UPDATE existing record
    if (result && result.length > 0) {
      const id = result[0].id;

      updateGeneralInfoModel(id, data, (updateErr: any) => {
        if (updateErr) {
          console.error("Update General Info Error:", updateErr);

          return res.status(500).json({
            success: false,
            message: "Failed to update general information",
          });
        }

        return res.status(200).json({
          success: true,
          message: "General information updated successfully",
        });
      });
    } else {
      // INSERT new record
      saveGeneralInfoModel(data, (saveErr: any, insertResult: any) => {
        if (saveErr) {
          console.error("Save General Info Error:", saveErr);

          return res.status(500).json({
            success: false,
            message: "Failed to save general information",
          });
        }

        return res.status(201).json({
          success: true,
          message: "General information saved successfully",
          id: insertResult.insertId,
        });
      });
    }
  });
};

// DELETE GENERAL INFORMATION
export const deleteGeneralInfo = (
  _req: Request,
  res: Response
) => {
  getGeneralInfoModel((err: any, result: any) => {
    if (err) {
      console.error("Find General Info Error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to find general information",
      });
    }

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "General information not found",
      });
    }

    const id = result[0].id;

    deleteGeneralInfoModel(id, (deleteErr: any) => {
      if (deleteErr) {
        console.error("Delete General Info Error:", deleteErr);

        return res.status(500).json({
          success: false,
          message: "Failed to delete general information",
        });
      }

      return res.status(200).json({
        success: true,
        message: "General information deleted successfully",
      });
    });
  });
};
