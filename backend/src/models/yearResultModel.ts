import db from "../config/db";

interface YearResultData {
  year: string;
  totalStudents: number;
  passedStudents: number;
  result: number;
}

// SAVE YEAR RESULT
export const saveYearResultModel = (
  data: YearResultData,
  callback: any
) => {
  const query = `
    INSERT INTO year_results
    (year, total_students, passed_students, result)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      data.year,
      data.totalStudents,
      data.passedStudents,
      data.result,
    ],
    callback
  );
};

// GET ALL YEAR RESULTS
export const getYearResultsModel = (callback: any) => {
  const query = `
    SELECT * FROM year_results
    ORDER BY id DESC
  `;

  db.query(query, callback);
};

// GET YEAR RESULT BY ID
export const getYearResultByIdModel = (
  id: number,
  callback: any
) => {
  const query = `
    SELECT * FROM year_results
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};

// UPDATE YEAR RESULT
export const updateYearResultModel = (
  id: number,
  data: YearResultData,
  callback: any
) => {
  const query = `
    UPDATE year_results
    SET year = ?,
        total_students = ?,
        passed_students = ?,
        result = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [
      data.year,
      data.totalStudents,
      data.passedStudents,
      data.result,
      id,
    ],
    callback
  );
};

// DELETE YEAR RESULT
export const deleteYearResultModel = (
  id: number,
  callback: any
) => {
  const query = `
    DELETE FROM year_results
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};