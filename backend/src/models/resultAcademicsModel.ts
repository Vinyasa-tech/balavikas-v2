import db from "../config/db";

// SAVE DOCUMENT
export const saveResultAcademicsModel = (
  data: {
    title: string;
    fileName: string;
  },
  callback: any
) => {
  const query = `
    INSERT INTO result_academics (title, file_name)
    VALUES (?, ?)
  `;

  db.query(query, [data.title, data.fileName], callback);
};

// GET ALL DOCUMENTS
export const getResultAcademicsModel = (callback: any) => {
  const query = `
    SELECT *
    FROM result_academics
    ORDER BY id DESC
  `;

  db.query(query, callback);
};

// GET DOCUMENT BY ID
export const getResultAcademicsByIdModel = (
  id: number,
  callback: any
) => {
  const query = `
    SELECT *
    FROM result_academics
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};

// UPDATE DOCUMENT
export const updateResultAcademicsModel = (
  id: number,
  data: {
    title: string;
    fileName: string;
  },
  callback: any
) => {
  const query = `
    UPDATE result_academics
    SET title = ?, file_name = ?
    WHERE id = ?
  `;

  db.query(query, [data.title, data.fileName, id], callback);
};

// DELETE DOCUMENT
export const deleteResultAcademicsModel = (
  id: number,
  callback: any
) => {
  const query = `
    DELETE FROM result_academics
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};