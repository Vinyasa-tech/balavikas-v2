
import db from "../config/db";

// ================= TRUSTEE INTERFACE =================

export interface TrusteeData {
  trustees_name: string;
  trustees_designation: string;
  trustees_message: string;
  trustees_photo: string;
}

// ================= SAVE TRUSTEE =================

export const saveTrusteeModel = (
  data: TrusteeData,
  callback: any
) => {
  const sql = `
    INSERT INTO trustees (
      trustees_name,
      trustees_designation,
      trustees_message,
      trustees_photo
    )
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      data.trustees_name,
      data.trustees_designation,
      data.trustees_message,
      data.trustees_photo,
    ],
    callback
  );
};

// ================= GET ALL TRUSTEES =================

export const getTrusteesModel = (callback: any) => {
  const sql = `
    SELECT *
    FROM trustees
    ORDER BY id DESC
  `;

  db.query(sql, callback);
};

// ================= GET TRUSTEE BY ID =================

export const getTrusteeByIdModel = (
  id: number | string,
  callback: any
) => {
  const sql = `
    SELECT *
    FROM trustees
    WHERE id = ?
  `;

  db.query(sql, [id], (err: any, result: any) => {
    if (err) {
      return callback(err);
    }

    callback(null, result.length ? result[0] : null);
  });
};

// ================= UPDATE TRUSTEE =================

export const updateTrusteeModel = (
  id: number | string,
  data: TrusteeData,
  callback: any
) => {
  const sql = `
    UPDATE trustees
    SET
      trustees_name = ?,
      trustees_designation = ?,
      trustees_message = ?,
      trustees_photo = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      data.trustees_name,
      data.trustees_designation,
      data.trustees_message,
      data.trustees_photo,
      id,
    ],
    callback
  );
};

// ================= DELETE TRUSTEE =================

export const deleteTrusteeModel = (
  id: number | string,
  callback: any
) => {
  const sql = `
    DELETE FROM trustees
    WHERE id = ?
  `;

  db.query(sql, [id], callback);
};
