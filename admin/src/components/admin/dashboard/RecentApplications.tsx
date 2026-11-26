
import React, { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { getRecentApplications } from "@/services/applicationApi";

interface Application {
  id: number;
  student_name: string;
  admission_class: string;
  status: string;
  created_at: string;
}

const RecentApplications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  // FETCH RECENT APPLICATIONS
  const fetchApplications = async () => {
    try {
      setLoading(true);

      const res = await getRecentApplications();

      setApplications(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (err) {
      console.error("FETCH RECENT APPLICATIONS ERROR:", err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // STATUS COLORS
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Under Review":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <Card className="w-full rounded-2xl border border-blue-100 shadow-sm">

      <CardHeader>
        <CardTitle className="text-lg font-bold text-[#204B86]">
          Recent Applications
        </CardTitle>

        <p className="text-sm text-slate-500">
          Latest student admission applications.
        </p>
      </CardHeader>

      <CardContent>

        {/* DESKTOP TABLE */}

        <div className="hidden overflow-x-auto md:block">

          <Table>

            <TableHeader>
              <TableRow>
                <TableHead>Application No.</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Admission Class</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applied Date</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center">
                    Loading applications...
                  </TableCell>
                </TableRow>
              ) : applications.length > 0 ? (

                applications.map((app) => (
                  <TableRow key={app.id}>

                    <TableCell className="font-medium">
                      {app.id}
                    </TableCell>

                    <TableCell className="font-semibold text-[#204B86]">
                      {app.student_name}
                    </TableCell>

                    <TableCell>
                      {app.admission_class}
                    </TableCell>

                    <TableCell>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(app.status)}`}
                      >
                        {app.status || "New"}
                      </span>
                    </TableCell>

                    <TableCell>
                      {app.created_at
                        ? new Date(app.created_at).toLocaleDateString("en-IN")
                        : "-"}
                    </TableCell>

                  </TableRow>
                ))

              ) : (

                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-8 text-center text-slate-500"
                  >
                    No applications found.
                  </TableCell>
                </TableRow>

              )}

            </TableBody>

          </Table>

        </div>

        {/* MOBILE VIEW */}

        <div className="space-y-3 md:hidden">

          {loading ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Loading applications...
            </p>
          ) : applications.length > 0 ? (

            applications.map((app) => (

              <div
                key={app.id}
                className="rounded-xl border border-blue-100 p-4"
              >

                <div className="flex items-center justify-between">

                  <p className="font-bold text-[#204B86]">
                    Application #{app.id}
                  </p>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(app.status)}`}
                  >
                    {app.status || "New"}
                  </span>

                </div>

                <p className="mt-3 font-semibold text-slate-800">
                  {app.student_name}
                </p>

                <div className="mt-2 flex justify-between text-sm text-slate-500">
                  <span>Class: {app.admission_class}</span>

                  <span>
                    {app.created_at
                      ? new Date(app.created_at).toLocaleDateString("en-IN")
                      : "-"}
                  </span>
                </div>

              </div>

            ))

          ) : (

            <p className="py-6 text-center text-sm text-slate-500">
              No applications found.
            </p>

          )}

        </div>

      </CardContent>
    </Card>
  );
};

export default RecentApplications;
