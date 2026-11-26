import { Request, Response } from "express";

import {
  saveYearResultModel,
  getYearResultsModel,
  getYearResultByIdModel,
  updateYearResultModel,
  deleteYearResultModel,
} from "../models/yearResultModel";

// VALIDATE ID
const getValidId = (req: Request): number | null => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
};

// VALIDATE AND PREPARE RESULT DATA
const validateResultData = (body: any) => {
  const year =
    typeof body.year === "string" ? body.year.trim() : "";

  const totalStudents = Number(body.totalStudents);
  const passedStudents = Number(body.passedStudents);

  if (!year || year.length > 20) {
    return {
      error: "Please enter a valid examination year.",
    };
  }

  if (
    !Number.isInteger(totalStudents) ||
    totalStudents <= 0
  ) {
    return {
      error: "Please enter a valid total number of students.",
    };
  }

  if (
    !Number.isInteger(passedStudents) ||
    passedStudents < 0 ||
    passedStudents > totalStudents
  ) {
    return {
      error: "Passed students cannot exceed total students.",
    };
  }

  const result = Number(
    ((passedStudents / totalStudents) * 100).toFixed(2)
  );

  return {
    data: {
      year,
      totalStudents,
      passedStudents,
      result,
    },
  };
};

// SAVE YEAR RESULT
export const saveYearResult = (
  req: Request,
  res: Response
) => {
  const validation = validateResultData(req.body);

  if (validation.error || !validation.data) {
    return res.status(400).json({
      success: false,
      message: validation.error,
    });
  }

  saveYearResultModel(
    validation.data,
    (err: any, result: any) => {
      if (err) {
        console.error("SAVE YEAR RESULT ERROR:", err);

        return res.status(500).json({
          success: false,
          message: "Failed to save examination result.",
        });
      }

      return res.status(201).json({
        success: true,
        message: "Examination result saved successfully.",
        id: result.insertId,
      });
    }
  );
};

// GET ALL YEAR RESULTS
export const getYearResults = (
  _req: Request,
  res: Response
) => {
  getYearResultsModel((err: any, result: any) => {
    if (err) {
      console.error("GET YEAR RESULTS ERROR:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch examination results.",
      });
    }

    const results = result.map((item: any) => ({
      id: item.id,
      year: item.year,
      totalStudents: Number(item.total_students),
      passedStudents: Number(item.passed_students),
      result: Number(item.result),
    }));

    return res.status(200).json({
      success: true,
      data: results,
    });
  });
};

// GET YEAR RESULT BY ID
export const getYearResultById = (
  req: Request,
  res: Response
) => {
  const id = getValidId(req);

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid examination result ID.",
    });
  }

  getYearResultByIdModel(
    id,
    (err: any, result: any) => {
      if (err) {
        console.error("GET YEAR RESULT ERROR:", err);

        return res.status(500).json({
          success: false,
          message: "Failed to fetch examination result.",
        });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Examination result not found.",
        });
      }

      const item = result[0];

      return res.status(200).json({
        success: true,
        data: {
          id: item.id,
          year: item.year,
          totalStudents: Number(item.total_students),
          passedStudents: Number(item.passed_students),
          result: Number(item.result),
        },
      });
    }
  );
};

// UPDATE YEAR RESULT
export const updateYearResult = (
  req: Request,
  res: Response
) => {
  const id = getValidId(req);

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid examination result ID.",
    });
  }

  const validation = validateResultData(req.body);

  if (validation.error || !validation.data) {
    return res.status(400).json({
      success: false,
      message: validation.error,
    });
  }

  getYearResultByIdModel(
    id,
    (findError: any, existing: any) => {
      if (findError) {
        console.error("FIND YEAR RESULT ERROR:", findError);

        return res.status(500).json({
          success: false,
          message: "Failed to find examination result.",
        });
      }

      if (!existing || existing.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Examination result not found.",
        });
      }

      updateYearResultModel(
        id,
        validation.data!,
        (updateError: any) => {
          if (updateError) {
            console.error("UPDATE YEAR RESULT ERROR:", updateError);

            return res.status(500).json({
              success: false,
              message: "Failed to update examination result.",
            });
          }

          return res.status(200).json({
            success: true,
            message: "Examination result updated successfully.",
          });
        }
      );
    }
  );
};

// DELETE YEAR RESULT
export const deleteYearResult = (
  req: Request,
  res: Response
) => {
  const id = getValidId(req);

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid examination result ID.",
    });
  }

  getYearResultByIdModel(
    id,
    (findError: any, existing: any) => {
      if (findError) {
        console.error("FIND YEAR RESULT ERROR:", findError);

        return res.status(500).json({
          success: false,
          message: "Failed to find examination result.",
        });
      }

      if (!existing || existing.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Examination result not found.",
        });
      }

      deleteYearResultModel(
        id,
        (deleteError: any) => {
          if (deleteError) {
            console.error("DELETE YEAR RESULT ERROR:", deleteError);

            return res.status(500).json({
              success: false,
              message: "Failed to delete examination result.",
            });
          }

          return res.status(200).json({
            success: true,
            message: "Examination result deleted successfully.",
          });
        }
      );
    }
  );
};