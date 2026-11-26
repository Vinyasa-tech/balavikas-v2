
import db from "../config/db";

// ============================================
// GET HOME ABOUT
// ============================================

export const getHomeAboutModel = (callback: any) => {
  db.query(
    `
    SELECT
      id,
      school_heading,
      content,
      school_photo,
      created_at,
      updated_at
    FROM home_about
    ORDER BY id DESC
    LIMIT 1
    `,
    callback
  );
};

// ============================================
// GET HOME ABOUT BY ID
// ============================================

export const getHomeAboutByIdModel = (
  id: number,
  callback: any
) => {
  db.query(
    `
    SELECT *
    FROM home_about
    WHERE id = ?
    LIMIT 1
    `,
    [id],
    (err: any, result: any[]) => {
      if (err) return callback(err);

      callback(null, result[0] || null);
    }
  );
};

// ============================================
// SAVE HOME ABOUT
// ============================================

export const saveHomeAboutModel = (
  data: any,
  callback: any
) => {
  db.query(
    `
    INSERT INTO home_about
    (
      school_heading,
      content,
      school_photo
    )
    VALUES (?, ?, ?)
    `,
    [
      data.school_heading,
      data.content,
      data.school_photo,
    ],
    callback
  );
};

// ============================================
// UPDATE HOME ABOUT
// ============================================

export const updateHomeAboutModel = (
  id: number,
  data: any,
  callback: any
) => {
  db.query(
    `
    UPDATE home_about
    SET
      school_heading = ?,
      content = ?,
      school_photo = ?
    WHERE id = ?
    `,
    [
      data.school_heading,
      data.content,
      data.school_photo,
      id,
    ],
    callback
  );
};

// ============================================
// DELETE HOME ABOUT
// ============================================

export const deleteHomeAboutModel = (
  id: number,
  callback: any
) => {
  db.query(
    `
    DELETE FROM home_about
    WHERE id = ?
    `,
    [id],
    callback
  );
};
