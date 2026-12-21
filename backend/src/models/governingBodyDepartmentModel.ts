import db from "../config/db";

// ================= Save Department =================

export const saveGoverningBodyDepartmentModel = (
  data: any,
  callback: any
) => {

  db.query(
    `
    INSERT INTO governing_body_departments
    (
      department_name
    )
    VALUES
    (?)
    `,
    [
      data.departmentName
    ],
    callback
  );

};

// ================= Get All Departments =================

export const getGoverningBodyDepartmentModel = (
  callback: any
) => {

  db.query(
    `
    SELECT *
    FROM governing_body_departments
    ORDER BY id DESC
    `,
    callback
  );

};

// ================= Get Department By ID =================

export const getGoverningBodyDepartmentByIdModel = (
  id: any,
  callback: any
) => {

  db.query(
    `
    SELECT *
    FROM governing_body_departments
    WHERE id = ?
    `,
    [id],
    callback
  );

};

// ================= Update Department =================

export const updateGoverningBodyDepartmentModel = (
  id: any,
  data: any,
  callback: any
) => {

  db.query(
    `
    UPDATE governing_body_departments
    SET
      department_name = ?
    WHERE id = ?
    `,
    [
      data.departmentName,
      id
    ],
    callback
  );

};

// ================= Delete Department =================

export const deleteGoverningBodyDepartmentModel = (
  id: any,
  callback: any
) => {

  db.query(
    `
    DELETE FROM governing_body_departments
    WHERE id = ?
    `,
    [id],
    callback
  );

};