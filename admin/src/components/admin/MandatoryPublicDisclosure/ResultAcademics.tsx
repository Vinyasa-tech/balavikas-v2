
import React, { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  FileText,
  Upload,
  Save,
  RotateCcw,
  PencilLine,
  Trash2,
  FileDown,
  Eye,
} from "lucide-react";

import {
  getResultAcademics,
  saveResultAcademics,
  updateResultAcademics,
  deleteResultAcademics,
} from "@/services/resultAcademicsApi";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ResultDocument {
  id: number;
  title: string;
  fileName: string;
  fileUrl: string;
}

const ResultAcademics: React.FC = () => {
  const fileRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    document: null as File | null,
  });

  const [documents, setDocuments] = useState<ResultDocument[]>([]);
  const [preview, setPreview] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ================= FETCH DOCUMENTS =================

  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await getResultAcademics();

      if (response.data.success) {
        setDocuments(response.data.data || []);
      } else {
        setDocuments([]);
        setErrorMessage(
          response.data.message || "Failed to fetch documents."
        );
      }
    } catch (error: any) {
      console.error("FETCH RESULT ACADEMICS ERROR:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Failed to load academic documents."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // ================= SELECT PDF =================

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Please upload a PDF document.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      document: file,
    }));

    setPreview(file.name);
  };

  // ================= SAVE / UPDATE =================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter Documents / Information.");
      return;
    }

    if (!formData.document && editingId === null) {
      alert("Please upload a PDF document.");
      return;
    }

    try {
      setIsSaving(true);

      const payload = new FormData();

      payload.append("title", formData.title.trim());

      if (formData.document) {
        payload.append("document", formData.document);
      }

      const response =
        editingId !== null
          ? await updateResultAcademics(editingId, payload)
          : await saveResultAcademics(payload);

      alert(
        response.data.message ||
          "Academic document saved successfully."
      );

      handleReset();
      await fetchDocuments();
    } catch (error: any) {
      console.error("SAVE RESULT ACADEMICS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to save academic document."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ================= EDIT DOCUMENT =================

  const handleEdit = (item: ResultDocument) => {
    setEditingId(item.id);

    setFormData({
      title: item.title,
      document: null,
    });

    setPreview(
      item.fileName.split("/").pop() || item.fileName
    );

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ================= DELETE DOCUMENT =================

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this academic document?"
    );

    if (!confirmed) return;

    try {
      const response = await deleteResultAcademics(id);

      alert(
        response.data.message ||
          "Academic document deleted successfully."
      );

      if (editingId === id) {
        handleReset();
      }

      await fetchDocuments();
    } catch (error: any) {
      console.error("DELETE RESULT ACADEMICS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete academic document."
      );
    }
  };

  // ================= RESET FORM =================

  const handleReset = () => {
    setFormData({
      title: "",
      document: null,
    });

    setPreview("");
    setEditingId(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  // ================= UI =================

  return (
    <div className="space-y-6 p-2 sm:p-4">

{/* HEADER */}
<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* BACKGROUND CIRCLES */}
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

    <div className="pointer-events-none absolute right-8 top-1/2 z-0 -translate-y-1/2">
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

    {/* LEFT BLUE LINE */}
    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    {/* ICON */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <GraduationCap className="h-8 w-8 text-white" />
    </div>

    {/* TITLE CONTENT */}
    <div className="relative z-10 min-w-0">

      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Mandatory Public Disclosure
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Result & Academics
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Upload and manage academic results and related documents.
      </p>

    </div>
  </div>
</div>

      {/* FORM */}

      <Card className="rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-5 sm:p-8">

          <div className="mb-6 flex items-center gap-3 border-b border-[#D7EAFB] pb-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF]">
              <FileText className="h-5 w-5 text-[#204B86]" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#204B86]">
                3. Result and Academics
              </h2>

              <p className="text-sm text-slate-500">
                Enter academic document details and upload the PDF.
              </p>
            </div>

          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* DOCUMENT TITLE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Documents / Information
                <span className="text-red-500"> *</span>
              </label>

              <Input
                name="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                placeholder="Enter result or academic document information"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black"
              />
            </div>

            {/* UPLOAD PDF */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Upload Document (PDF)

                {editingId === null && (
                  <span className="text-red-500"> *</span>
                )}
              </label>

              <div
                onClick={() => fileRef.current?.click()}
                className="cursor-pointer rounded-2xl border-2 border-dashed border-[#00A0E3] bg-[#EAF4FF] p-8 text-center transition hover:bg-[#DCEEFF]"
              >
                <Upload className="mx-auto mb-3 h-10 w-10 text-[#00A0E3]" />

                <p className="font-semibold text-[#204B86]">
                  {preview || "Click to Upload PDF"}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  PDF files only
                </p>
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="application/pdf,.pdf"
                hidden
                onChange={handleFileChange}
              />

              {editingId !== null && (
                <p className="mt-2 text-xs text-slate-500">
                  Leave the upload empty to keep the existing document.
                </p>
              )}
            </div>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-3 border-t border-[#D7EAFB] pt-5">

              <Button
                type="submit"
                disabled={isSaving || isLoading}
                 className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]">
                <Save className="mr-2 h-4 w-4" />

                {isSaving
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Document"
                    : "Save Document"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="rounded-xl border-[#00A0E3]/40 px-6 text-[#204B86] transition-all hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>

            </div>

          </form>
        </CardContent>
      </Card>

      {/* DOCUMENTS TABLE */}

      <Card className="rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-[#EAF5FF] p-6">
            <h2 className="text-xl font-bold text-[#204B86]">
              Added Result & Academic Documents
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage uploaded academic documents.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF] text-[#204B86]">

                  <th className="px-6 py-4 text-left">
                    DOCUMENTS / INFORMATION
                  </th>

                  <th className="px-6 py-4 text-left">
                    UPLOADED FILE
                  </th>

                  <th className="px-6 py-4 text-left">
                    ACTION
                  </th>

                </tr>
              </thead>

              <tbody>

                {isLoading ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-10 text-center text-sm text-slate-500"
                    >
                      Loading academic documents...
                    </td>
                  </tr>
                ) : errorMessage ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-10 text-center text-sm text-red-600"
                    >
                      {errorMessage}
                    </td>
                  </tr>
                ) : documents.length > 0 ? (
                  documents.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E5F0FA] transition-colors hover:bg-[#F0F8FF]"
                    >

                      <td className="px-6 py-4 font-medium text-[#14284B]">
                        {item.title}
                      </td>

                      <td className="px-6 py-4">
                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#204B86] underline hover:text-[#00A0E3]"
                        >
                          <FileDown className="h-4 w-4 text-red-500" />

                          {item.fileName.split("/").pop()}
                        </a>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-2">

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
                            className="border-red-300 text-red-600 hover:bg-red-50"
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
                      className="py-10 text-center text-sm text-slate-500"
                    >
                      No result or academic documents uploaded yet.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default ResultAcademics;
