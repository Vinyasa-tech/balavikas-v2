
import React, { useState, useEffect, useRef } from "react";

import {
  Megaphone,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import {
  saveMarquee,
  getMarquee,
  updateMarquee,
  deleteMarquee,
} from "@/services/marqueeApi";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import Pagination from "@/components/admin/pagination/Pagination";

const MarqueeSettings: React.FC = () => {
  const marqueePageRef = useRef<HTMLDivElement>(null);

  const [marqueeText, setMarqueeText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [marqueeList, setMarqueeList] = useState<any[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [isSaving, setIsSaving] = useState(false);

  const marqueePerPage = 10;

  const totalPages = Math.ceil(
    marqueeList.length / marqueePerPage
  );

  const startIndex = (currentPage - 1) * marqueePerPage;

  const currentMarquees = marqueeList.slice(
    startIndex,
    startIndex + marqueePerPage
  );

  // ================= FETCH MARQUEES =================

  const fetchMarquees = async () => {
    try {
      const res = await getMarquee();

      setMarqueeList(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error("Marquee Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchMarquees();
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
    setMarqueeText("");
    setEditingId(null);
  };

  // ================= SAVE / UPDATE =================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!marqueeText.trim()) {
      alert("Marquee Text Required");
      return;
    }

    try {
      setIsSaving(true);

      const data = {
        marqueeText: marqueeText.trim(),
      };

      if (editingId !== null) {
        await updateMarquee(String(editingId), data);

        alert("Marquee Updated Successfully");
      } else {
        await saveMarquee(data);

        alert("Marquee Added Successfully");
      }

      resetForm();
      await fetchMarquees();

    } catch (error: any) {
      console.error("Marquee Save Error:", error);

      alert(
        error?.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ================= EDIT =================

  const handleEdit = (item: any) => {
    setMarqueeText(item.marquee_text);
    setEditingId(item.id);

    setTimeout(() => {
      marqueePageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ================= DELETE =================

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete Marquee Text?")) return;

    try {
      await deleteMarquee(String(id));

      if (editingId === id) {
        resetForm();
      }

      alert("Marquee Deleted Successfully");
      await fetchMarquees();

    } catch (error: any) {
      console.error("Marquee Delete Error:", error);

      alert(
        error?.response?.data?.message ||
        "Failed to delete marquee"
      );
    }
  };

  return (
    <div
      ref={marqueePageRef}
      className="space-y-6 p-2 sm:p-4"
    >

  {/* ================= HEADER ================= */}

<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

  <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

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
      <Megaphone className="h-8 w-8 text-white" />
    </div>

    {/* TITLE */}
    <div className="relative z-10 min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Website Marquee Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Marquee Settings
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Create and manage scrolling announcements.
      </p>
    </div>
  </div>
</div>
      {/* ================= FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId !== null
                ? "Update Marquee"
                : "Add Marquee"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the announcement text to display on your website.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                Marquee Text
              </label>

              <Input
                placeholder="Admissions Open 2026"
                value={marqueeText}
                onChange={(e) => setMarqueeText(e.target.value)}
                className="h-11 w-full rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
              />
            </div>

            {/* BUTTONS */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-[#E7F1FA] pt-5">

              {editingId !== null && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-lg border-[#D7EAFB] px-6 text-[#204B86] hover:bg-[#EAF4FF]"
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-7 text-white shadow-sm hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />

                {isSaving
                  ? "Saving..."
                  : editingId !== null
                  ? "Update Marquee"
                  : "Save Marquee"}
              </Button>

            </div>

          </form>
        </CardContent>
      </Card>

      {/* ================= ADDED MARQUEE TEXTS ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">

            <h2 className="text-xl font-bold text-[#14284B]">
              Added Marquee Texts
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage marquee announcements.
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    SL.NO
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    MARQUEE TEXT
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>

                </tr>
              </thead>

              <tbody>

                {currentMarquees.length > 0 ? (
                  currentMarquees.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-[#14284B]">
                        {item.marquee_text}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(item)}
                            className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF]"
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Marquee Texts Found
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          <div className="border-t border-[#D7EAFB] px-6 py-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default MarqueeSettings;
