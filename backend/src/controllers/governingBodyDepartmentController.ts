import {
  saveGoverningBodyDepartmentModel,
  getGoverningBodyDepartmentModel,
  getGoverningBodyDepartmentByIdModel,
  updateGoverningBodyDepartmentModel,
  deleteGoverningBodyDepartmentModel,
} from "../models/governingBodyDepartmentModel";

import {
  validateGoverningBodyDepartment,
} from "../schemas/governingBodyDepartmentSchema";

// ================= Save Department =================

export const saveDepartment = (
  req: any,
  res: any
) => {

  const error = validateGoverningBodyDepartment(req.body);

  if (error) {
    return res.status(400).json({
      message: error,
    });
  }

  saveGoverningBodyDepartmentModel(
    req.body,
    (err: any) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Department Added Successfully",
      });

    }
  );

};

// ================= Get All Departments =================

export const getDepartments = (
  _req: any,
  res: any
) => {

  getGoverningBodyDepartmentModel(
    (err: any, result: any) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};

// ================= Get Department By ID =================

export const getDepartmentById = (
  req: any,
  res: any
) => {

  getGoverningBodyDepartmentByIdModel(
    req.params.id,
    (err: any, result: any) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          message: "Department Not Found",
        });
      }

      res.json(result[0]);

    }
  );

};

// ================= Update Department =================

export const updateDepartment = (
  req: any,
  res: any
) => {

  const error = validateGoverningBodyDepartment(req.body);

  if (error) {
    return res.status(400).json({
      message: error,
    });
  }

  updateGoverningBodyDepartmentModel(
    req.params.id,
    req.body,
    (err: any) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Department Updated Successfully",
      });

    }
  );

};

// ================= Delete Department =================

export const deleteDepartment = (
  req: any,
  res: any
) => {

  deleteGoverningBodyDepartmentModel(
    req.params.id,
    (err: any) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Department Deleted Successfully",
      });

    }
  );

};