import db from "../config/db";

// Get all classes
export const getClassesModel = (callback: any) => {
  db.query(
    "SELECT * FROM classes ORDER BY id DESC",
    callback
  );
};

// Get class by ID
export const getClassByIdModel = (
  id: string,
  callback: any
) => {
  db.query(
    "SELECT * FROM classes WHERE id = ?",
    [id],
    callback
  );
};

// Add class
export const createClassModel = (
  data: any,
  callback: any
) => {
  const sql = `
    INSERT INTO classes (class_name)
    VALUES (?)
  `;

  db.query(
    sql,
    [data.className.trim()],
    callback
  );
};

// Update class
export const updateClassModel = (
  id: string,
  data: any,
  callback: any
) => {
  const sql = `
    UPDATE classes
    SET class_name = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [data.className.trim(), id],
    callback
  );
};

// Delete class
export const deleteClassModel = (
  id: string,
  callback: any
) => {
  db.query(
    "DELETE FROM classes WHERE id = ?",
    [id],
    callback
  );
};