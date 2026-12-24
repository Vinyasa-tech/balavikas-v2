
import React, { useEffect, useState } from "react";
import {
  Eye,
  Download,
  Trash2,
} from "lucide-react";

import Pagination from "@/components/admin/pagination/Pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/* ================= TYPES ================= */

export interface Applicant {
  id: number;
  applicationNo: string;
  submittedDate: string;
  applicationFor: string;
  fullName: string;
  dob: string;
  gender: string;
  bloodGroup: string | null;
  phone: string;
  alternatePhone: string | null;
  motherTongue: string;
  fatherName: string;
  motherName: string;
  guardianName: string | null;
  previousSchoolAffiliation: string | null;
  previousSchoolName: string | null;
  satsNumber: string | null;
  hostelFacility: string;
  schoolBusFacility: string;
  ksrtcBusPass: string;
  status: "New" | "Pending" | "Approved" | "Rejected" | "Under Review";
}

/* ================= PROPS ================= */

interface Props {
  applicants: Applicant[];
  selectedApplicant: Applicant | null;
  onViewDetails: (applicant: Applicant) => void;
  onDelete: (id: number) => void;
}

/* ================= COMPONENT ================= */

const ApplicationTable: React.FC<Props> = ({
  applicants,
  onViewDetails,
  onDelete,
}) => {
  /* ================= PAGINATION ================= */

  const [currentPage, setCurrentPage] = useState(1);

  const applicationsPerPage = 10;

  const totalPages = Math.ceil(
    applicants.length / applicationsPerPage
  );

  const startIndex =
    (currentPage - 1) * applicationsPerPage;

  const currentApplicants = applicants.slice(
    startIndex,
    startIndex + applicationsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  /* ================= RESET PAGE ================= */

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  /* ================= DELETE APPLICATION ================= */

  const handleDelete = (applicant: Applicant) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to permanently delete application ${applicant.applicationNo}?`
    );

    if (confirmDelete) {
      onDelete(applicant.id);
    }
  };

  /* ================= PDF DOWNLOAD ================= */

  const downloadPDF = (applicant: Applicant) => {
    const win = window.open("", "_blank");

    if (!win) {
      alert("Please allow pop-ups to download the application.");
      return;
    }

    // Escape values before inserting them into HTML.
    const escapeHtml = (value: unknown): string =>
      String(value ?? "-").replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };

        return entities[char];
      });

    const rows = (items: [string, unknown][]) =>
      items
        .map(
          ([label, value]) => `
            <tr>
              <td>${escapeHtml(label)}</td>
              <td>${escapeHtml(value)}</td>
            </tr>
          `
        )
        .join("");

    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${escapeHtml(applicant.applicationNo)}</title>

          <style>
           body {
  font-family: Arial, sans-serif;
  padding: 30px;
  color: #333;
}

h1 {
  text-align: center;
  color: #1D4785;
  font-size: 26px;
  font-weight: bold;
}

h2 {
  margin-top: 25px;
  color: #1D4785;
  border-bottom: 2px solid #1D4785;
  padding-bottom: 6px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

td {
  border: 1px solid #d1ddeb;
  padding: 10px;
}

td:first-child {
  width: 35%;
  font-weight: bold;
  background: #EEF3FA;
  color: #1D4785;
}

@media print {
  body {
    padding: 10px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
          </style>
        </head>

        <body>
          <h1>Balavikas English Medium School</h1>

          <p style="text-align:center">
            Admission Application Form
          </p>

          <h2>Application Details</h2>

          <table>
            ${rows([
              ["Application Number", applicant.applicationNo],
              [
                "Submitted Date",
                applicant.submittedDate
                  ? new Date(applicant.submittedDate).toLocaleString()
                  : "-",
              ],
              ["Admission Class", applicant.applicationFor],
              ["Status", applicant.status],
            ])}
          </table>

          <h2>Student Details</h2>

          <table>
            ${rows([
              ["Student Name", applicant.fullName],
              ["Date of Birth", applicant.dob],
              ["Gender", applicant.gender],
              ["Blood Group", applicant.bloodGroup],
              ["Mother Tongue", applicant.motherTongue],
              ["Contact Number", applicant.phone],
              ["Alternate Phone", applicant.alternatePhone],
              ["Father's Name", applicant.fatherName],
              ["Mother's Name", applicant.motherName],
              ["Guardian's Name", applicant.guardianName],
            ])}
          </table>

          <h2>Previous School Details</h2>

          <table>
            ${rows([
              ["School Affiliation", applicant.previousSchoolAffiliation],
              ["Previous School", applicant.previousSchoolName],
              ["SATS Number", applicant.satsNumber],
            ])}
          </table>

          <h2>Facilities</h2>

          <table>
            ${rows([
              ["Hostel Facility", applicant.hostelFacility],
              ["School Bus Facility", applicant.schoolBusFacility],
              ["KSRTC Bus Pass", applicant.ksrtcBusPass],
            ])}
          </table>

          <script>
            window.onload = function () {
              window.print();
            };
          </script>
        </body>
      </html>
    `);

    win.document.close();
  };

  /* ================= UI ================= */

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">

        <div className="border-b p-5">
          <h2 className="text-lg font-bold">
            Applications
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">

            <thead className="bg-gray-50">
              <tr>
                <Th>Application No.</Th>
                <Th>Student Name</Th>
                <Th>Class</Th>
                <Th>Contact</Th>
                <Th>Submitted Date</Th>
                <Th>Status</Th>
                <Th>Action</Th>
              </tr>
            </thead>

            <tbody>
              {currentApplicants.length > 0 ? (
                currentApplicants.map((applicant) => (
                  <tr key={applicant.id} className="border-t">

                    <Td>{applicant.applicationNo}</Td>

                    <Td>{applicant.fullName}</Td>

                    <Td>{applicant.applicationFor}</Td>

                    <Td>{applicant.phone}</Td>

                    <Td>
                      {applicant.submittedDate
                        ? new Date(
                            applicant.submittedDate
                          ).toLocaleDateString()
                        : "-"}
                    </Td>

                    <Td>{applicant.status}</Td>

                    <Td>
                      <div className="flex items-center gap-2">

                        {/* VIEW BUTTON */}
                        <Button
                          size="sm"
                          onClick={() => onViewDetails(applicant)}
                          title="View Application"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        {/* DOWNLOAD BUTTON */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadPDF(applicant)}
                          title="Download Application"
                        >
                          <Download className="h-4 w-4" />
                        </Button>

                        {/* DELETE BUTTON */}
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(applicant)}
                          title="Delete Application"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>

                      </div>
                    </Td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-gray-500"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}

      </CardContent>
    </Card>
  );
};

/* ================= HELPERS ================= */

const Th = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <th className="px-4 py-3 text-left text-sm font-semibold">
    {children}
  </th>
);

const Td = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <td className="px-4 py-3 text-sm">
    {children}
  </td>
);

export default ApplicationTable;
