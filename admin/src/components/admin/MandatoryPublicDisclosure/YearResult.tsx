
import { useEffect, useState } from "react";
import {
  Save,
  RotateCcw,
  PencilLine,
  Trash2,
  GraduationCap,
} from "lucide-react";

import {
  getYearResults,
  saveYearResult,
  updateYearResult,
  deleteYearResult,
} from "@/services/yearResultApi";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface YearResultData {
  id: number;
  year: string;
  totalStudents: number;
  passedStudents: number;
  result: number;
}

const YearResult = () => {
  const [year, setYear] = useState("");
  const [totalStudents, setTotalStudents] = useState("");
  const [passedStudents, setPassedStudents] = useState("");

  const [results, setResults] = useState<YearResultData[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // CALCULATE RESULT PERCENTAGE
  const total = Number(totalStudents);
  const passed = Number(passedStudents);

  const percentage =
    total > 0 && passed >= 0 && passed <= total
      ? (passed / total) * 100
      : 0;

  // FETCH ALL RESULTS
  const fetchResults = async () => {
    try {
      setIsLoading(true);

      const response = await getYearResults();

      if (response.data.success) {
        setResults(response.data.data || []);
      } else {
        setResults([]);
      }
    } catch (error: any) {
      console.error("FETCH YEAR RESULTS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch examination results."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // LOAD RESULTS WHEN COMPONENT MOUNTS
  useEffect(() => {
    fetchResults();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setYear("");
    setTotalStudents("");
    setPassedStudents("");
    setEditingId(null);
  };

  // SAVE / UPDATE RESULT
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!year.trim()) {
      alert("Please enter the year.");
      return;
    }

    if (!Number.isInteger(total) || total <= 0) {
      alert("Please enter a valid number of students.");
      return;
    }

    if (
      !Number.isInteger(passed) ||
      passed < 0 ||
      passed > total
    ) {
      alert("Passed students cannot exceed the total students.");
      return;
    }

    try {
      setIsSaving(true);

      const resultData = {
        year: year.trim(),
        totalStudents: total,
        passedStudents: passed,
      };

      let response;

      if (editingId !== null) {
        // UPDATE EXISTING RESULT
        response = await updateYearResult(
          editingId,
          resultData
        );
      } else {
        // SAVE NEW RESULT
        response = await saveYearResult(resultData);
      }

      alert(
        response.data.message ||
          "Examination result saved successfully."
      );

      resetForm();

      // REFRESH TABLE FROM DATABASE
      await fetchResults();
    } catch (error: any) {
      console.error("SAVE YEAR RESULT ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to save examination result."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // EDIT RESULT
  const handleEdit = (item: YearResultData) => {
    setYear(item.year);
    setTotalStudents(String(item.totalStudents));
    setPassedStudents(String(item.passedStudents));
    setEditingId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE RESULT
  const handleDelete = async (id: number) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this result?"
      )
    ) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await deleteYearResult(id);

      alert(
        response.data.message ||
          "Examination result deleted successfully."
      );

      if (editingId === id) {
        resetForm();
      }

      // REFRESH TABLE FROM DATABASE
      await fetchResults();
    } catch (error: any) {
      console.error("DELETE YEAR RESULT ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete examination result."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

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

        {/* HEADER CONTENT */}
        <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

          <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

          <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>

          <div className="min-w-0">
            <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
              Mandatory Public Disclosure
            </span>

           <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
              Year Result of the Board Examination
            </h1>

            <p className="mt-1 text-sm text-slate-600">
              Add and manage annual board examination results.
            </p>
          </div>
        </div>
      </div>

      {/* FORM */}
      <Card className="border border-[#DCEEFF] shadow-sm">
        <CardContent className="space-y-5 p-5 sm:p-6">

          <div className="border-b border-[#DCEEFF] pb-3">
            <h2 className="text-lg font-semibold text-[#204B86]">
              {editingId !== null
                ? "Update Examination Result"
                : "Add Examination Result"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the board examination details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* YEAR */}
              <div className="space-y-2">
                <Label className="font-medium text-[#14284B]">
                  Year <span className="text-red-500">*</span>
                </Label>

                <Input
                  type="text"
                  placeholder="e.g. 2025-2026"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="border-slate-300 focus-visible:ring-[#00A0E3]"
                  required
                />
              </div>

              {/* TOTAL STUDENTS */}
              <div className="space-y-2">
                <Label className="font-medium text-[#14284B]">
                  No. of Students{" "}
                  <span className="text-red-500">*</span>
                </Label>

                <Input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Enter total number of students"
                  value={totalStudents}
                  onChange={(e) =>
                    setTotalStudents(e.target.value)
                  }
                  className="border-slate-300 focus-visible:ring-[#00A0E3]"
                  required
                />
              </div>

              {/* PASSED STUDENTS */}
              <div className="space-y-2">
                <Label className="font-medium text-[#14284B]">
                  No. of Passed Students{" "}
                  <span className="text-red-500">*</span>
                </Label>

                <Input
                  type="number"
                  min="0"
                  max={totalStudents || undefined}
                  step="1"
                  placeholder="Enter number of passed students"
                  value={passedStudents}
                  onChange={(e) =>
                    setPassedStudents(e.target.value)
                  }
                  className="border-slate-300 focus-visible:ring-[#00A0E3]"
                  required
                />
              </div>

              {/* RESULT PERCENTAGE */}
              <div className="space-y-2">
                <Label className="font-medium text-[#14284B]">
                  Result (%)
                </Label>

                <div className="flex h-10 items-center rounded-md border border-[#B8DDF5] bg-[#F0F8FF] px-3">
                  <span className="text-lg font-bold text-[#204B86]">
                    {percentage.toFixed(2)}%
                  </span>

                  <span className="ml-2 text-xs text-slate-500">
                    (Automatically calculated)
                  </span>
                </div>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap justify-end gap-3 border-t border-[#DCEEFF] pt-4">

              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                disabled={isSaving}
                className="border-slate-300 text-slate-600 hover:bg-slate-100"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>

              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]">
                <Save className="mr-2 h-4 w-4" />
                {isSaving
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Result"
                    : "Save Result"}
              </Button>

            </div>
          </form>
        </CardContent>
      </Card>

      {/* RESULTS TABLE */}
      <Card className="overflow-hidden border border-[#DCEEFF] shadow-sm">

        <div className="border-b border-[#DCEEFF] bg-[#F0F8FF] px-5 py-4">
          <h2 className="font-semibold text-[#204B86]">
            Added Board Examination Results
          </h2>
        </div>

        <CardContent className="p-0">
          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px] text-sm">

              <thead className="bg-[#EAF4FF] text-[#204B86]">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">
                    Year
                  </th>

                  <th className="px-5 py-3 text-center font-semibold">
                    No. of Students
                  </th>

                  <th className="px-5 py-3 text-center font-semibold">
                    No. of Passed Students
                  </th>

                  <th className="px-5 py-3 text-center font-semibold">
                    Result (%)
                  </th>

                  <th className="px-5 py-3 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-slate-500"
                    >
                      Loading examination results...
                    </td>
                  </tr>
                ) : results.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-slate-500"
                    >
                      No examination results added yet.
                    </td>
                  </tr>
                ) : (
                  results.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-slate-100 hover:bg-[#F8FBFF]"
                    >
                      <td className="px-5 py-4 font-medium text-[#14284B]">
                        {item.year}
                      </td>

                      <td className="px-5 py-4 text-center text-slate-600">
                        {item.totalStudents}
                      </td>

                      <td className="px-5 py-4 text-center text-slate-600">
                        {item.passedStudents}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span className="rounded-full bg-[#E1F3FF] px-3 py-1 font-semibold text-[#204B86]">
                          {Number(item.result).toFixed(2)}%
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center gap-2">

                          {/* EDIT */}
                          <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            onClick={() => handleEdit(item)}
                            disabled={deletingId === item.id}
                            className="h-8 w-8 border-[#B8DDF5] text-[#204B86] hover:bg-[#EAF4FF]"
                          >
                            <PencilLine className="h-4 w-4" />
                          </Button>

                          {/* DELETE */}
                          <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            disabled={deletingId === item.id}
                            className="h-8 w-8 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
                          >
                            {deletingId === item.id ? (
                              <span className="text-xs">...</span>
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>

                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default YearResult;
