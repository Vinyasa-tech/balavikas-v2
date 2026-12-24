
import db from "../config/db";

export const saveApplicationModel = (
  data: any,
  callback: any
) => {
  const query = `
    INSERT INTO applications (
      student_name,
      father_name,
      mother_name,
      guardian_name,
      dob,
      gender,
      blood_group,
      contact_number,
      phone_number,
      mother_tongue,
      previous_school_affiliation,
      previous_school_name,
      sats_number,
      admission_class,
      hostel_facility,
      school_bus_facility,
      ksrtc_bus_pass
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.studentName.trim(),
    data.fatherName.trim(),
    data.motherName.trim(),
    data.guardianName?.trim() || null,
    data.dob,
    data.gender,
    data.bloodGroup || null,
    data.contactNumber,
    data.phoneNumber || null,
    data.motherTongue,
    data.previousSchoolAffiliation || null,
    data.previousSchoolName?.trim() || null,
    data.satsNumber?.trim() || null,
    data.admissionClass,
    data.hostelFacility || "Not Required",
    data.schoolBusFacility || "Not Required",
    data.ksrtcBusPass || "Not Required",
  ];

  db.query(query, values, callback);
};

export const getApplicationsModel = (callback: any) => {
  db.query(
    "SELECT * FROM applications ORDER BY id DESC",
    callback
  );
};

export const getApplicationByIdModel = (
  id: string,
  callback: any
) => {
  db.query(
    "SELECT * FROM applications WHERE id = ?",
    [id],
    callback
  );
};

export const updateApplicationStatusModel = (
  id: string,
  status: string,
  callback: any
) => {
  db.query(
    "UPDATE applications SET status = ? WHERE id = ?",
    [status, id],
    callback
  );
};

export const getDashboardCountsModel = (callback: any) => {
  const query = `
    SELECT
      COUNT(*) AS totalApplications,
      COALESCE(SUM(status = 'Approved'), 0) AS approved,
      COALESCE(SUM(status = 'Pending'), 0) AS pending,
      COALESCE(SUM(status = 'New'), 0) AS newAdmissions,
      COALESCE(SUM(status = 'Under Review'), 0) AS underReview,
      COALESCE(SUM(status = 'Rejected'), 0) AS rejected
    FROM applications
  `;

  db.query(query, callback);
};

export const getMonthlyApplicationsModel = (callback: any) => {
  const query = `
    SELECT
      MONTH(created_at) AS monthNumber,
      DATE_FORMAT(created_at, '%b') AS month,
      COUNT(*) AS applications
    FROM applications
    WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
    GROUP BY MONTH(created_at), DATE_FORMAT(created_at, '%b')
    ORDER BY MONTH(created_at)
  `;

  db.query(query, callback);
};

export const getCourseWiseStatsModel = (callback: any) => {
  const query = `
    SELECT
      admission_class AS name,
      COUNT(*) AS applications
    FROM applications
    GROUP BY admission_class
    ORDER BY applications DESC
  `;

  db.query(query, callback);
};

export const getRecentApplicationsModel = (callback: any) => {
  const query = `
    SELECT
      id,
      student_name,
      admission_class,
      status,
      created_at
    FROM applications
    WHERE status IN ('New', 'Pending', 'Under Review')
    ORDER BY created_at DESC, id DESC
    LIMIT 10
  `;

  db.query(query, callback);
};

// ================= DELETE APPLICATION =================

export const deleteApplicationModel = (
  id: string,
  callback: any
) => {
  const query = `
    DELETE FROM applications
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};