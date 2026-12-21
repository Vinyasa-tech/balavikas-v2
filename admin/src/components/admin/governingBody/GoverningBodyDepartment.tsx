
import React, { useEffect, useRef, useState } from "react";

import {
  FolderOpen,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  getGoverningBodyDepartment,
  saveGoverningBodyDepartment,
  updateGoverningBodyDepartment,
  deleteGoverningBodyDepartment,
} from "@/services/governingBodyDepartmentApi";

import Pagination from "@/components/admin/pagination/Pagination";

const GoverningBodyDepartment = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  const [departmentName, setDepartmentName] = useState("");
  const [departments, setDepartments] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const departmentsPerPage = 10;

  const totalPages = Math.ceil(
    departments.length / departmentsPerPage
  );

  const startIndex = (currentPage - 1) * departmentsPerPage;

  const currentDepartments = departments.slice(
    startIndex,
    startIndex + departmentsPerPage
  );

  // ================= FETCH DEPARTMENTS =================

  const fetchDepartments = async () => {
    try {
      const res = await getGoverningBodyDepartment();

      setDepartments(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error("Fetch Department Error:", error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  // ================= PAGINATION =================

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  // ================= RESET FORM =================

  const resetForm = () => {
    setDepartmentName("");
    setEditingId(null);
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!departmentName.trim()) {
      alert("Department Name is required");
      return;
    }

    try {
      setIsSaving(true);

      const data = {
        departmentName: departmentName.trim(),
      };

      if (editingId) {
      await updateGoverningBodyDepartment(Number(editingId), {
  departmentName: departmentName.trim(),
});

        alert("Department Updated Successfully");
      } else {
        await saveGoverningBodyDepartment(data);

        alert("Department Added Successfully");
      }

      resetForm();
      await fetchDepartments();

    } catch (error) {
      console.error("Save Department Error:", error);
      alert("Something went wrong");
    } finally {
      setIsSaving(false);
    }
  };

  // ================= EDIT =================

  const handleEdit = (item: any) => {
    setDepartmentName(item.department_name || "");
    setEditingId(String(item.id));

    setTimeout(() => {
      pageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ================= DELETE =================

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this department?")) return;

    try {
     await deleteGoverningBodyDepartment(Number(id));
      await fetchDepartments();

      alert("Department Deleted Successfully");
    } catch (error) {
      console.error("Delete Department Error:", error);
      alert("Failed to delete department");
    }
  };

  return (
    <div
      ref={pageRef}
      className="space-y-6 p-2 sm:p-4"
    >

   
{/* ================= GOVERNING BODY DEPARTMENT HEADER ================= */}

<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* Decorative background circles */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

  <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

  {/* Decorative dots */}
  <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
      />
    ))}
  </div>

  {/* Open Book Decoration */}
  <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

    <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

    <div className="absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">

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

      {/* Decorative dots */}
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

    {/* Left accent line */}
    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    {/* Header Icon */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <FolderOpen className="h-8 w-8 text-white" />
    </div>

    {/* Header Text */}
    <div className="relative z-10 min-w-0">

      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Governing Body Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Governing Body Departments
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Create and manage governing body departments.
      </p>

    </div>
  </div>
</div>


      {/* ================= DEPARTMENT FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-5 sm:p-6">

          <div className="mb-6">

            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update Department" : "Add Department"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter a department name to organize governing body members.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* DEPARTMENT NAME */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                Department Name *
              </label>

              <Input
                placeholder="Enter department name (e.g. Management)"
                value={departmentName}
                onChange={(e) => setDepartmentName(e.target.value)}
                className="h-11 w-full rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
              />

            </div>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-3">

              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-6 text-white shadow-sm hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />

                {isSaving
                  ? "Saving..."
                  : editingId
                  ? "Update Department"
                  : "Save Department"}
              </Button>

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-lg border-[#D7EAFB] text-[#204B86] hover:bg-[#EAF4FF]"
                >
                  Cancel
                </Button>
              )}

            </div>

          </form>

        </CardContent>
      </Card>

      {/* ================= ADDED DEPARTMENTS ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

          {/* TABLE HEADER */}

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">

            <h2 className="text-xl font-bold text-[#14284B]">
              Added Governing Body Departments
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all department names.
            </p>

          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[600px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    SL.NO
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    DEPARTMENT NAME
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>

                </tr>
              </thead>

              <tbody>

                {departments.length === 0 ? (

                  <tr>
                    <td
                      colSpan={3}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Departments Found
                    </td>
                  </tr>

                ) : (

                  currentDepartments.map((item: any, index: number) => (

                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-[#14284B]">
                        {item.department_name}
                      </td>

                      <td className="px-6 py-4">

                        <div className="flex flex-wrap gap-2">

                          {/* EDIT */}

                          <Button
                            type="button"
                            variant="outline"
                            className="h-9 rounded-lg border-[#00A0E3]/40 text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
                            onClick={() => handleEdit(item)}
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          {/* DELETE */}

                          <Button
                            type="button"
                            variant="outline"
                            className="h-9 rounded-lg border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50"
                            onClick={() => handleDelete(String(item.id))}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

          {/* PAGINATION */}

          {totalPages > 0 && (
            <div className="border-t border-[#D7EAFB] px-5 py-4 sm:px-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}

        </CardContent>
      </Card>

    </div>
  );
};

export default GoverningBodyDepartment;
