import db from "../config/db";

// SAVE ABOUT
export const saveAboutModel = (
  data: any,
  callback: any
) => {
  db.query(
    `
    INSERT INTO about
    (
      school_name,
      quote,
      content,
      vision,
      mission,
      school_photo
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      data.schoolName,
      data.quote,
      data.content,
      data.vision,
      data.mission,
      data.schoolPhoto,
    ],
    callback
  );
};

// GET ABOUT
export const getAboutModel = (
  callback: any
) => {
  db.query(
    "SELECT * FROM about ORDER BY id DESC LIMIT 1",
    callback
  );
};

// UPDATE ABOUT
export const updateAboutModel = (
  id: number,
  data: any,
  callback: any
) => {
  db.query(
    `
    UPDATE about
    SET
      school_name = ?,
      quote = ?,
      content = ?,
      vision = ?,
      mission = ?,
      school_photo = ?
    WHERE id = ?
    `,
    [
      data.schoolName,
      data.quote,
      data.content,
      data.vision,
      data.mission,
      data.schoolPhoto,
      id,
    ],
    callback
  );
};

// DELETE ABOUT
export const deleteAboutModel = (
  callback: any
) => {
  db.query(
    "DELETE FROM about",
    callback
  );
};