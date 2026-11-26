
import React, { useEffect, useState } from "react";
import type { Applicant } from "./ApplicationTable";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  BookOpen,
  User,
  FileText,
  CheckCircle,
  Clock3,
  Send,
  X,
  CalendarDays,
  Bus,
  House,
} from "lucide-react";

interface Props {
  applicant: Applicant;
  onUpdateStatus: (
    id: number,
    status: Applicant["status"]
  ) => void | Promise<void>;
  onClose: () => void;
}

const ApplicationDetails: React.FC<Props> = ({
  applicant,
  onUpdateStatus,
  onClose,
}) => {
  const [status, setStatus] = useState<Applicant["status"]>(
    applicant.status
  );

  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    setStatus(applicant.status);
  }, [applicant.id, applicant.status]);

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      await onUpdateStatus(applicant.id, status);
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (value: string | null | undefined) => {
    if (!value) return "-";

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
  };

  return (
    <Card className="rounded-2xl border border-[#00A0E3]/20 bg-white shadow-sm">
      <CardContent className="p-0">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#00A0E3]/20 bg-white p-5">
          <div>
            <h2 className="text-xl font-bold text-[#204B86]">
              Application Form Details
            </h2>

            <p className="text-sm text-slate-500">
              Full admission details of {applicant.fullName}
            </p>

            <p className="mt-1 text-sm font-semibold text-[#00A0E3]">
              {applicant.applicationNo}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 rounded-2xl border border-[#00A0E3]/20 bg-[#EAF4FF] px-4 py-3 shadow-sm sm:flex">
              <CalendarDays className="h-5 w-5 text-[#00A0E3]" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#204B86]">
                  Submitted On
                </p>

                <p className="whitespace-nowrap text-sm font-bold text-slate-800">
                  {formatDate(applicant.submittedDate)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close application details"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-5">
          <FormSection
            icon={<BookOpen className="h-5 w-5 text-[#00A0E3]" />}
            title="Step 1 — Admission Details"
            rows={[
              ["Application Number", applicant.applicationNo],
              ["Admission Class", applicant.applicationFor],
              ["Submitted Date", formatDate(applicant.submittedDate)],
              ["Application Status", applicant.status],
            ]}
          />

          <FormSection
            icon={<User className="h-5 w-5 text-[#00A0E3]" />}
            title="Step 2 — Student Details"
            rows={[
              ["Student Name", applicant.fullName],
              ["Date of Birth", applicant.dob],
              ["Gender", applicant.gender],
              ["Blood Group", applicant.bloodGroup],
              ["Contact Number", applicant.phone],
              ["Alternate Phone", applicant.alternatePhone],
              ["Mother Tongue", applicant.motherTongue],
              ["SATS Number", applicant.satsNumber],
            ]}
          />

          <FormSection
            icon={<User className="h-5 w-5 text-[#00A0E3]" />}
            title="Step 3 — Family Details"
            rows={[
              ["Father's Name", applicant.fatherName],
              ["Mother's Name", applicant.motherName],
              ["Guardian's Name", applicant.guardianName],
            ]}
          />

          <FormSection
            icon={<FileText className="h-5 w-5 text-[#00A0E3]" />}
            title="Step 4 — Previous School Details"
            rows={[
              [
                "School Affiliation",
                applicant.previousSchoolAffiliation,
              ],
              ["Previous School Name", applicant.previousSchoolName],
            ]}
          />

          {/* Facilities */}
          <div className="overflow-hidden rounded-2xl border border-[#00A0E3]/20">
            <div className="flex items-center gap-2 border-b border-[#00A0E3]/20 bg-[#EAF4FF] px-5 py-4">
              <House className="h-5 w-5 text-[#00A0E3]" />

              <h3 className="font-bold text-[#204B86]">
                Step 5 — Facilities
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
              <FacilityInfo
                icon={<House className="h-5 w-5 text-[#00A0E3]" />}
                label="Hostel Facility"
                value={applicant.hostelFacility}
              />

              <FacilityInfo
                icon={<Bus className="h-5 w-5 text-[#00A0E3]" />}
                label="School Bus Facility"
                value={applicant.schoolBusFacility}
              />

              <FacilityInfo
                icon={<Bus className="h-5 w-5 text-[#00A0E3]" />}
                label="KSRTC Bus Pass"
                value={applicant.ksrtcBusPass}
              />
            </div>
          </div>

          {/* Status summary */}
          <div className="rounded-2xl border border-[#00A0E3]/20 p-5">
            <h3 className="mb-4 text-lg font-bold text-[#204B86]">
              Application Status
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <StatusInfo
                icon={
                  <CheckCircle className="h-4 w-4 text-green-600" />
                }
                label="Application Number"
                value={applicant.applicationNo}
              />

              <StatusInfo
                icon={<Clock3 className="h-4 w-4 text-[#00A0E3]" />}
                label="Current Status"
                value={applicant.status}
              />
            </div>
          </div>

          {/* Update status */}
          <div className="rounded-2xl border border-[#00A0E3]/25 bg-[#F0F8FF] p-5">
            <h3 className="mb-3 text-lg font-bold text-[#204B86]">
              Update Admission Status
            </h3>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value as Applicant["status"]
                  )
                }
                className="w-full rounded-xl border border-[#00A0E3]/30 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/20"
              >
                <option value="New">New</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <Button
                type="button"
                disabled={updating || status === applicant.status}
                onClick={handleUpdate}
                className="gap-2 bg-[#204B86] text-white transition hover:bg-[#163967] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {updating ? "Updating..." : "Update Status"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const FormSection = ({
  title,
  icon,
  rows,
}: {
  title: string;
  icon: React.ReactNode;
  rows: [string, unknown][];
}) => (
  <div className="overflow-hidden rounded-2xl border border-[#00A0E3]/20">
    <div className="flex items-center gap-2 border-b border-[#00A0E3]/20 bg-[#EAF4FF] px-5 py-4">
      {icon}
      <h3 className="font-bold text-[#204B86]">{title}</h3>
    </div>

    <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label}>
          <label className="mb-1.5 block text-sm font-semibold text-[#204B86]">
            {label}
          </label>

          <div className="min-h-[44px] break-words rounded-xl border border-[#00A0E3]/15 bg-white px-4 py-2.5 text-sm text-slate-700">
            {value === null || value === undefined || value === ""
              ? "-"
              : String(value)}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FacilityInfo = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
}) => (
  <div className="flex items-center gap-3 rounded-xl border border-[#00A0E3]/20 bg-white p-4 transition hover:border-[#00A0E3]/50">
    {icon}

    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="font-semibold text-[#204B86]">
        {value || "-"}
      </p>
    </div>
  </div>
);

const StatusInfo = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="rounded-xl border border-[#00A0E3]/20 bg-white p-4">
    <div className="flex items-center gap-2 text-sm text-slate-500">
      {icon}
      {label}
    </div>

    <p className="mt-1 break-words font-bold text-[#204B86]">
      {value}
    </p>
  </div>
);

export default ApplicationDetails;
