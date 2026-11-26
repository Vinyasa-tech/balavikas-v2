import db from "../config/db";

// SAVE GENERAL INFORMATION
export const saveGeneralInfoModel = (
  data: any,
  callback: any
) => {
  db.query(
    `
    INSERT INTO general_info
    (
      school_name,
      affiliation_number,
      school_code,
      address,
      principal_name,
      principal_qualification,
      email,
      landline,
      mobile
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      data.schoolName,
      data.affiliationNumber,
      data.schoolCode,
      data.address,
      data.principalName,
      data.principalQualification,
      data.email,
      data.landline,
      data.mobile
    ],
    callback
  );
};


// GET GENERAL INFORMATION
export const getGeneralInfoModel = (
  callback: any
) => {
  db.query(
    `
    SELECT *
    FROM general_info
    ORDER BY id ASC
    LIMIT 1
    `,
    callback
  );
};


// UPDATE GENERAL INFORMATION
export const updateGeneralInfoModel = (
  id: any,
  data: any,
  callback: any
) => {
  db.query(
    `
    UPDATE general_info
    SET
      school_name = ?,
      affiliation_number = ?,
      school_code = ?,
      address = ?,
      principal_name = ?,
      principal_qualification = ?,
      email = ?,
      landline = ?,
      mobile = ?
    WHERE id = ?
    `,
    [
      data.schoolName,
      data.affiliationNumber,
      data.schoolCode,
      data.address,
      data.principalName,
      data.principalQualification,
      data.email,
      data.landline,
      data.mobile,
      id
    ],
    callback
  );
};


// GET GENERAL INFORMATION BY ID
export const getGeneralInfoByIdModel = (
  id: any,
  callback: any
) => {
  db.query(
    `
    SELECT *
    FROM general_info
    WHERE id = ?
    `,
    [id],
    (err: any, result: any) => {
      if (err) return callback(err);

      callback(
        null,
        result.length ? result[0] : null
      );
    }
  );
};


// DELETE GENERAL INFORMATION
export const deleteGeneralInfoModel = (
  id: any,
  callback: any
) => {
  db.query(
    `
    DELETE FROM general_info
    WHERE id = ?
    `,
    [id],
    callback
  );
};