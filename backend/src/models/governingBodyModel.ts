
import db from "../config/db";

// ================= SAVE GOVERNING BODY =================

export const saveGoverningBodyModel = (
  data: any,
  callback: any
) => {

  db.query(
    `
    INSERT INTO governing_body
    (
      name,
      role,
      content,
      photo,
      department_id
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      data.name,
      data.role,
      data.content,
      data.photo,
      data.department_id
    ],
    callback
  );

};

// ================= GET ALL MEMBERS =================

export const getGoverningBodyModel = (
  callback: any
) => {

  db.query(
    `
    SELECT
      gb.*,
      d.department_name
    FROM governing_body gb
    LEFT JOIN governing_body_departments d
      ON gb.department_id = d.id
    ORDER BY gb.id ASC
    `,
    callback
  );

};

// ================= UPDATE GOVERNING BODY =================

export const updateGoverningBodyModel = (
  id: string,
  data: any,
  callback: any
) => {

  db.query(
    `
    UPDATE governing_body
    SET
      name = ?,
      role = ?,
      content = ?,
      photo = ?,
      department_id = ?
    WHERE id = ?
    `,
    [
      data.name,
      data.role,
      data.content,
      data.photo,
      data.department_id,
      id
    ],
    callback
  );

};

// ================= DELETE GOVERNING BODY =================

export const deleteGoverningBodyModel = (
  id: string,
  callback: any
) => {

  db.query(
    `
    DELETE FROM governing_body
    WHERE id = ?
    `,
    [id],
    callback
  );

};

// ================= GET MEMBER BY ID =================

export const getGoverningBodyByIdModel = (
  id: number | string,
  callback: any
) => {

  const sql = `
    SELECT *
    FROM governing_body
    WHERE id = ?
  `;

  db.query(
    sql,
    [id],
    (err: any, result: any) => {

      if (err) {
        return callback(err);
      }

      callback(
        null,
        result.length ? result[0] : null
      );

    }
  );

};
