import db from "../config/db";

export const saveDocumentsInformationModel = (
  data: {
    title: string;
    fileName: string;
  },
  callback: any
) => {
  const query = `
    INSERT INTO documents_information
    (title, file_name)
    VALUES (?, ?)
  `;

  db.query(
    query,
    [data.title, data.fileName],
    callback
  );
};

export const getDocumentsInformationModel = (
  callback: any
) => {
  const query = `
    SELECT *
    FROM documents_information
    ORDER BY id DESC
  `;

  db.query(query, callback);
};

export const getDocumentsInformationByIdModel = (
  id: string,
  callback: any
) => {
  const query = `
    SELECT *
    FROM documents_information
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};

export const updateDocumentsInformationModel = (
  id: string,
  data: {
    title: string;
    fileName: string;
  },
  callback: any
) => {
  const query = `
    UPDATE documents_information
    SET title = ?, file_name = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [data.title, data.fileName, id],
    callback
  );
};

export const deleteDocumentsInformationModel = (
  id: string,
  callback: any
) => {
  const query = `
    DELETE FROM documents_information
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};