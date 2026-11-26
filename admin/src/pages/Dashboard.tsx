import React, { useEffect, useState } from "react";
import {
  Users,
  FileText,
  CheckCircle,
  Clock,
  LayoutDashboard,
} from "lucide-react";

import AdmissionChart from "@/components/admin/dashboard/AdmissionChart";
import RecentApplications from "@/components/admin/dashboard/RecentApplications";
import CourseWiseStats from "@/components/admin/dashboard/CourseWiseStats";

import { Card, CardContent } from "@/components/ui/card";
import { getDashboardCounts } from "@/services/dashboardApi";

interface DashboardCounts {
  totalApplications: number;
  newAdmissions: number;
  approved: number;
  pending: number;
}

const Dashboard: React.FC = () => {
  const [counts, setCounts] = useState<DashboardCounts>({
    totalApplications: 0,
    newAdmissions: 0,
    approved: 0,
    pending: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchDashboardCounts = async () => {
    try {
      const response = await getDashboardCounts();
      setCounts(response.data);
    } catch (error) {
      console.error("Failed to load dashboard counts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardCounts();
  }, []);

  const stats = [
    {
      title: "Total Applications",
      value: counts.totalApplications,
      icon: <FileText className="h-5 w-5 text-orange-600" />,
    },
    {
      title: "New Admissions",
      value: counts.newAdmissions,
      icon: <Users className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Approved",
      value: counts.approved,
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
    },
    {
      title: "Pending",
      value: counts.pending,
      icon: <Clock className="h-5 w-5 text-yellow-600" />,
    },
  ];

  return (
    <div className="w-full min-w-0 overflow-x-hidden space-y-6 p-4 sm:p-6">

      {/* =========================================
          DASHBOARD HEADER
      ========================================= */}
 
{/* ================= DASHBOARD HEADER ================= */}

<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

  <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

  {/* DECORATIVE DOTS */}
  <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
      />
    ))}
  </div>

  {/* BOOK DECORATION */}
  <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

    <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

    <div className="absolute right-8 top-1/2 z-0 -translate-y-1/2">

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

  {/* HEADER CONTENT */}
  <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

    {/* LEFT ACCENT */}
    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    {/* ICON */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <LayoutDashboard className="h-8 w-8 text-white" />
    </div>

    {/* TITLE */}
    <div className="relative z-10 min-w-0">

      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Dashboard
      </span>

     <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Dashboard
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Welcome back! Here's your admission summary.
      </p>

    </div>
  </div>
</div>

      {/* =========================================
          STATISTICS
      ========================================= */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item, index) => (
          <StatsCard
            key={index}
            title={item.title}
            value={loading ? "..." : item.value}
            icon={item.icon}
          />
        ))}
      </div>

      {/* =========================================
          CHARTS
      ========================================= */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Admission Chart */}
        <div className="xl:col-span-2">
          <AdmissionChart />
        </div>

        {/* Course Wise Statistics */}
        <div>
          <CourseWiseStats />
        </div>

      </div>

      {/* =========================================
          RECENT APPLICATIONS
      ========================================= */}
      <RecentApplications />

    </div>
  );
};

export default Dashboard;


/* =========================================
   STATISTICS CARD
========================================= */

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
}

const StatsCard = ({
  title,
  value,
  icon,
}: StatsCardProps) => {
  return (
    <Card className="rounded-2xl border shadow-sm">

      <CardContent className="flex items-center justify-between px-5">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h2>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
          {icon}
        </div>

      </CardContent>

    </Card>
  );
};