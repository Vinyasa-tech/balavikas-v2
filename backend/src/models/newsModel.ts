
import db from "../config/db";

// ================= SAVE NEWS =================

export const saveNewsModel = (
  data: any,
  callback: any
) => {

  db.query(
    `
    INSERT INTO news
    (
      title,
      category,
      description,
      news_date,
      banner_image,
      video_url
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      data.title,
      data.category,
      data.description,
      data.date,
      data.bannerImage,
      data.videoUrl || null
    ],
    callback
  );

};

// ================= SAVE PARAGRAPH =================

export const saveParagraphModel = (
  newsId: number,
  paragraphNo: number,
  paragraph: string,
  callback: any
) => {

  db.query(
    `
    INSERT INTO news_paragraphs
    (
      news_id,
      paragraph_no,
      content
    )
    VALUES (?, ?, ?)
    `,
    [
      newsId,
      paragraphNo,
      paragraph
    ],
    callback
  );

};

// ================= GET ALL NEWS =================

export const getNewsModel = (
  callback: any
) => {

  db.query(
    `
    SELECT *
    FROM news
    ORDER BY id DESC
    `,
    callback
  );

};

// ================= GET PARAGRAPHS =================

export const getParagraphsModel = (
  newsId: number,
  callback: any
) => {

  db.query(
    `
    SELECT *
    FROM news_paragraphs
    WHERE news_id = ?
    ORDER BY paragraph_no ASC
    `,
    [newsId],
    callback
  );

};

// ================= UPDATE NEWS =================

export const updateNewsModel = (
  id: any,
  data: any,
  callback: any
) => {

  db.query(
    `
    UPDATE news
    SET
      title = ?,
      category = ?,
      description = ?,
      news_date = ?,
      banner_image = ?,
      video_url = ?
    WHERE id = ?
    `,
    [
      data.title,
      data.category,
      data.description,
      data.date,
      data.bannerImage,
      data.videoUrl || null,
      id
    ],
    callback
  );

};

// ================= DELETE PARAGRAPHS =================

export const deleteParagraphModel = (
  newsId: number,
  callback: any
) => {

  db.query(
    `
    DELETE FROM news_paragraphs
    WHERE news_id = ?
    `,
    [newsId],
    callback
  );

};

// ================= DELETE NEWS =================

export const deleteNewsModel = (
  id: any,
  callback: any
) => {

  db.query(
    `
    DELETE FROM news
    WHERE id = ?
    `,
    [id],
    callback
  );

};
