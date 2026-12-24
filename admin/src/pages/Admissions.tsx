
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

import {
  Users,
  FileText,
  ShieldCheck,
  Clock3,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import ApplicationTable, {
  type Applicant,
} from "@/components/admin/admissions/ApplicationTable";

import ApplicationDetails from "@/components/admin/admissions/ApplicationDetails";

import {
  getApplications,
  updateApplicationStatus,
  deleteApplication,
} from "@/services/applicationApi";

const Admissions: React.FC = () => {
  const location = useLocation();

  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [selectedApplicant, setSelectedApplicant] =
    useState<Applicant | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================= FETCH APPLICATIONS ================= */

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getApplications();

      const applicationData = Array.isArray(res.data)
        ? res.data
        : [];

      const formatted: Applicant[] = applicationData.map(
        (item: any) => ({
          id: Number(item.id),

          applicationNo:
            item.applicationNo ??
            `APP-${String(item.id).padStart(6, "0")}`,

          submittedDate:
            item.submittedDate ?? item.created_at ?? "",

          applicationFor:
            item.applicationFor ?? item.admission_class ?? "",

          fullName:
            item.fullName ?? item.student_name ?? "",

          dob: item.dob
            ? String(item.dob).slice(0, 10)
            : "",

          gender: item.gender ?? "",

          bloodGroup:
            item.bloodGroup ?? item.blood_group ?? null,

          phone:
            item.phone ??
            item.contact_number ??
            item.phone_number ??
            "",

          alternatePhone:
            item.alternatePhone ?? item.phone_number ?? null,

          motherTongue:
            item.motherTongue ?? item.mother_tongue ?? "",

          fatherName:
            item.fatherName ?? item.father_name ?? "",

          motherName:
            item.motherName ?? item.mother_name ?? "",

          guardianName:
            item.guardianName ?? item.guardian_name ?? null,

          previousSchoolAffiliation:
            item.previousSchoolAffiliation ??
            item.previous_school_affiliation ??
            null,

          previousSchoolName:
            item.previousSchoolName ??
            item.previous_school_name ??
            null,

          satsNumber:
            item.satsNumber ?? item.sats_number ?? null,

          hostelFacility:
            item.hostelFacility ??
            item.hostel_facility ??
            "Not Required",

          schoolBusFacility:
            item.schoolBusFacility ??
            item.school_bus_facility ??
            "Not Required",

          ksrtcBusPass:
            item.ksrtcBusPass ??
            item.ksrtc_bus_pass ??
            "Not Required",

          status: [
            "New",
            "Pending",
            "Approved",
            "Rejected",
            "Under Review",
          ].includes(item.status)
            ? item.status
            : "Pending",
        })
      );

      setApplicants(formatted);

    } catch (err) {
      console.error("Failed to fetch applications:", err);

      setError(
        "Unable to load applications. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  /* ================= INITIAL LOAD ================= */

  useEffect(() => {
    void fetchApplications();
  }, [fetchApplications]);

  /* ================= OPEN FROM NOTIFICATION ================= */

  useEffect(() => {
    const applicationId = location.state?.applicationId;

    if (applicationId == null || applicants.length === 0) {
      return;
    }

    const applicant = applicants.find(
      (item) =>
        String(item.id) === String(applicationId)
    );

    if (applicant) {
      setSelectedApplicant(applicant);
    }
  }, [applicants, location.state]);

  /* ================= DASHBOARD STATISTICS ================= */

  const stats = useMemo(
    () => ({
      total: applicants.length,

      documents: 0,

      verified: 0,

      pending: applicants.filter(
        (item) =>
          item.status === "Pending" ||
          item.status === "New" ||
          item.status === "Under Review"
      ).length,
    }),
    [applicants]
  );

  /* ================= UPDATE APPLICATION STATUS ================= */

  const updateStatus = async (
    id: number,
    status: Applicant["status"]
  ) => {
    try {
      await updateApplicationStatus(String(id), status);

      setApplicants((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status }
            : item
        )
      );

      setSelectedApplicant((prev) =>
        prev?.id === id
          ? { ...prev, status }
          : prev
      );

      alert("Status updated successfully.");

    } catch (error: any) {
      console.error(
        "Update failed:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Failed to update status."
      );
    }
  };

  /* ================= DELETE APPLICATION ================= */

  const handleDeleteApplication = async (id: number) => {
    try {
      console.log("Deleting application ID:", id);

      const response = await deleteApplication(id);

      if (response.data?.success) {

        // Remove deleted application from frontend state
        setApplicants((prev) =>
          prev.filter((item) => item.id !== id)
        );

        // Close details popup if deleted applicant is selected
        setSelectedApplicant((prev) =>
          prev?.id === id ? null : prev
        );

        alert("Application deleted successfully!");

      } else {
        alert(
          response.data?.message ||
          "Application could not be deleted."
        );
      }

    } catch (error: any) {
      console.error(
        "DELETE APPLICATION ERROR:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete application. Please try again."
      );
    }
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen space-y-6 bg-[#F0F8FF] p-4 sm:p-6">

      {/* ================= HEADER ================= */}

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

        <div className="relative overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

          {/* Decorative background elements */}

          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

          <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-[#00A0E3]/10" />

          {/* Decorative dots */}

          <div className="pointer-events-none absolute right-32 top-5 grid grid-cols-4 gap-3 opacity-40">
            {Array.from({ length: 12 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
              />
            ))}
          </div>

          {/* Book decoration */}

          <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

            <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

            <div className="pointer-events-none absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">

              <svg
                viewBox="0 0 140 110"
                className="relative h-36 w-40 text-[#204B86] opacity-[0.09]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 22 C28 14 48 19 68 32 L68 91 C48 78 28 73 8 81 Z" />

                <path d="M72 32 C92 19 112 14 132 22 L132 81 C112 73 92 78 72 91 Z" />

                <path d="M68 32 Q70 29 72 32 L72 91 Q70 88 68 91 Z" />

                <path d="M8 85 C30 78 49 83 68 96 C70 98 72 98 74 96 C93 83 112 78 132 85 L132 92 C110 85 91 91 72 104 L68 104 C49 91 30 85 8 92 Z" />
              </svg>

              <div className="absolute right-5 top-0 grid grid-cols-4 gap-3 opacity-40">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-2 w-2 rounded-full bg-[#00A0E3]/50"
                  />
                ))}
              </div>

            </div>
          </div>

          {/* Header content */}

          <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

            <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

            {/* Icon */}

            <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">

              <Users className="h-8 w-8 text-white" />

            </div>

            {/* Title */}

            <div className="min-w-0">

              <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
                Admin Admissions Management
              </span>

              <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
                Admissions Management
              </h1>

              <p className="mt-1 text-sm text-slate-600">
                Manage student applications.
              </p>

            </div>

          </div>
        </div>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

        <StatsCard
          title="Total Applications"
          value={stats.total}
          icon={
            <Users className="h-5 w-5 text-[#204B86]" />
          }
        />

        <StatsCard
          title="Documents"
          value={stats.documents}
          icon={
            <FileText className="h-5 w-5 text-[#00A0E3]" />
          }
        />

        <StatsCard
          title="Verified"
          value={stats.verified}
          icon={
            <ShieldCheck className="h-5 w-5 text-[#204B86]" />
          }
        />

        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={
            <Clock3 className="h-5 w-5 text-[#00A0E3]" />
          }
        />

      </div>

      {/* ================= APPLICATION TABLE ================= */}

      {loading ? (

        <div className="rounded-xl border bg-white p-8 text-center text-slate-500">
          Loading applications...
        </div>

      ) : error ? (

        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">

          <p>{error}</p>

          <button
            className="mt-2 font-semibold underline"
            onClick={() => void fetchApplications()}
          >
            Try again
          </button>

        </div>

      ) : (

        <ApplicationTable
          applicants={applicants}
          selectedApplicant={selectedApplicant}
          onViewDetails={setSelectedApplicant}
          onDelete={handleDeleteApplication}
        />

      )}

      {/* ================= APPLICATION DETAILS ================= */}

      {selectedApplicant && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[95vh] w-full max-w-7xl overflow-y-auto rounded-2xl bg-white">

            <ApplicationDetails
              applicant={selectedApplicant}
              onUpdateStatus={updateStatus}
              onClose={() => setSelectedApplicant(null)}
            />

          </div>

        </div>

      )}

    </div>
  );
};

/* ================= STATISTICS CARD ================= */

const StatsCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) => (

  <Card className="rounded-2xl border border-[#00A0E3]/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A0E3]/50 hover:shadow-md">

    <CardContent className="flex items-center justify-between p-5">

      <div>

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h2 className="mt-1 text-2xl font-bold text-[#204B86]">
          {value}
        </h2>

      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF4FF] ring-1 ring-[#00A0E3]/15">

        {icon}

      </div>

    </CardContent>

  </Card>
);

export default Admissions;
