import {
  getClassesModel,
  getClassByIdModel,
  createClassModel,
  updateClassModel,
  deleteClassModel,
} from "../models/classModel";

import { validateClass } from "../schemas/classSchema";

// Get all classes
export const getClasses = (_req: any, res: any) => {
  getClassesModel((err: any, result: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// Get class by ID
export const getClassById = (req: any, res: any) => {
  getClassByIdModel(req.params.id, (err: any, result: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "Class not found",
      });
    }

    res.json(result[0]);
  });
};

// Create class
export const createClass = (req: any, res: any) => {
  const error = validateClass(req.body);

  if (error) {
    return res.status(400).json({
      message: error,
    });
  }

  createClassModel(req.body, (err: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(201).json({
      message: "Class Saved Successfully",
    });
  });
};

// Update class
export const updateClass = (req: any, res: any) => {
  const error = validateClass(req.body);

  if (error) {
    return res.status(400).json({
      message: error,
    });
  }

  updateClassModel(req.params.id, req.body, (err: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Class Updated Successfully",
    });
  });
};

// Delete class
export const deleteClass = (req: any, res: any) => {
  deleteClassModel(req.params.id, (err: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Class Deleted Successfully",
    });
  });
};