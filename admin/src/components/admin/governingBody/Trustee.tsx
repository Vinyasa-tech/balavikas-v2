
import React, { useRef, useState, useEffect } from "react";
import {
  Users,
  User,
  Upload,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Pagination from "@/components/admin/pagination/Pagination";
import imageCompression from "browser-image-compression";

import {
  getTrustees,
  saveTrustee,
  updateTrustee,
  deleteTrustee,
} from "@/services/trusteeApi";

import { API_BASE_URL } from "@/config/constants";

// ================= TYPES =================

interface TrusteeFormData {
  name: string;
  designation: string;
  message: string;
  photo: File | null;
}

interface TrusteeMember {
  id: number;
  trustees_name: string;
  trustees_designation: string;
  trustees_message: string;
  trustees_photo: string;
}

const initialFormData: TrusteeFormData = {
  name: "",
  designation: "",
  message: "",
  photo: null,
};

// ================= IMAGE URL =================

const getTrusteePhotoUrl = (photo: string) => {
  if (!photo) return "";

  if (photo.startsWith("http://") || photo.startsWith("https://")) {
    return photo;
  }

  return `${API_BASE_URL}/files/${encodeURIComponent(photo)}`;
};

const Trustee = () => {
  const trusteePageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLInputElement | null>(null);

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [formData, setFormData] =
    useState<TrusteeFormData>(initialFormData);

  const [trustees, setTrustees] = useState<TrusteeMember[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const trusteesPerPage = 5;

  // ================= FETCH TRUSTEES =================

  const fetchTrustees = async () => {
    try {
      setLoading(true);

      const response = await getTrustees();

      // Supports either an array response or { data: [...] }
      const records = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : [];

      setTrustees(records);
    } catch (error: any) {
      console.error("Fetch trustees error:", error);
      alert(
        error?.response?.data?.message ||
          "Unable to fetch trustee details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrustees();
  }, []);

  // ================= PAGINATION =================

  const totalPages = Math.ceil(trustees.length / trusteesPerPage);

  const startIndex = (currentPage - 1) * trusteesPerPage;

  const currentTrustees = trustees.slice(
    startIndex,
    startIndex + trusteesPerPage
  );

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
    setFormData(initialFormData);
    setPhotoPreview(null);
    setEditingId(null);

    if (photoRef.current) {
      photoRef.current.value = "";
    }
  };

  // ================= PHOTO UPLOAD =================

  const handlePhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    let finalFile = file;

    if (file.size > 200 * 1024) {
      try {
        finalFile = await imageCompression(file, {
          maxSizeMB: 0.2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        });

        alert(
          `Photo compressed from ${Math.round(
            file.size / 1024
          )}KB to ${Math.round(finalFile.size / 1024)}KB`
        );
      } catch (error) {
        console.error(error);
        alert("Failed to compress image.");
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      photo: finalFile,
    }));

    setPhotoPreview(URL.createObjectURL(finalFile));
  };

  // ================= FORM SUBMIT =================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter trustee name.");
      return;
    }

    if (!formData.designation.trim()) {
      alert("Please enter designation.");
      return;
    }

    if (!formData.message.trim()) {
      alert("Please enter trustee message.");
      return;
    }

    if (!editingId && !formData.photo) {
      alert("Please upload trustee photo.");
      return;
    }

    try {
      setSubmitting(true);

      const data = new FormData();

      data.append("trustees_name", formData.name.trim());
      data.append(
        "trustees_designation",
        formData.designation.trim()
      );
      data.append("trustees_message", formData.message.trim());

      if (formData.photo) {
        data.append("trustees_photo", formData.photo);
      }

      if (editingId !== null) {
        await updateTrustee(editingId, data);
        alert("Trustee Updated Successfully.");
      } else {
        await saveTrustee(data);
        alert("Trustee Saved Successfully.");
      }

      resetForm();
      setCurrentPage(1);
      await fetchTrustees();
    } catch (error: any) {
      console.error("Save trustee error:", error);

      alert(
        error?.response?.data?.message ||
          "Unable to save trustee details."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ================= EDIT TRUSTEE =================

  const handleEdit = (item: TrusteeMember) => {
    setFormData({
      name: item.trustees_name,
      designation: item.trustees_designation,
      message: item.trustees_message,
      photo: null,
    });

    setPhotoPreview(getTrusteePhotoUrl(item.trustees_photo));
    setEditingId(item.id);

    if (photoRef.current) {
      photoRef.current.value = "";
    }

    setTimeout(() => {
      trusteePageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ================= DELETE TRUSTEE =================

  const handleDelete = async (id: number) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this trustee?"
      )
    ) {
      return;
    }

    try {
      await deleteTrustee(id);

      alert("Trustee Deleted Successfully.");

      if (editingId === id) {
        resetForm();
      }

      await fetchTrustees();
    } catch (error: any) {
      console.error("Delete trustee error:", error);

      alert(
        error?.response?.data?.message ||
          "Unable to delete trustee."
      );
    }
  };

  // ================= UI =================

  return (
    <div
      ref={trusteePageRef}
      className="space-y-8 p-2 sm:p-4"
    >
      {/* ================= TRUSTEE HEADER ================= */}

      <div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">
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

        <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">
          <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

          <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
            <Users className="h-8 w-8 text-white" />
          </div>

          <div className="min-w-0">
            <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
              Admin Trustee Management
            </span>

            <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
              Managing Trustees
            </h1>

            <p className="mt-1 text-sm text-slate-600">
              Add and manage trustee information.
            </p>
          </div>
        </div>
      </div>

      {/* ================= TRUSTEE FORM ================= */}

      <Card className="rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              {/* PHOTO UPLOAD */}

              <div className="flex flex-col items-center">
                <div
                  onClick={() => photoRef.current?.click()}
                  className="flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#00A0E3] bg-[#EAF4FF] transition-all hover:bg-[#DCEEFF]"
                >
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Trustee"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-[#00A0E3]" />
                  )}
                </div>

                <input
                  hidden
                  type="file"
                  accept="image/*"
                  ref={photoRef}
                  onChange={handlePhotoChange}
                />

                <button
                  type="button"
                  onClick={() => photoRef.current?.click()}
                  className="mt-3 flex items-center gap-1 text-sm font-medium text-[#204B86] hover:text-[#00A0E3]"
                >
                  <Upload size={16} />
                  Upload Photo
                </button>

                <span className="mt-1 text-xs text-gray-400">
                  JPG, PNG or WEBP
                </span>
              </div>

              {/* TRUSTEE FIELDS */}

              <div className="col-span-2 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#204B86]">
                    Trustee Name
                  </label>

                  <Input
                    placeholder="Trustee Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#204B86]">
                    Designation
                  </label>

                  <Input
                    placeholder="Role / Designation"
                    value={formData.designation}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        designation: e.target.value,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#204B86]">
                    Trustee Message
                  </label>

                  <textarea
                    rows={6}
                    placeholder="Enter complete trustee message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    className="min-h-[150px] w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"
                  />
                </div>
              </div>
            </div>

            {/* FORM BUTTONS */}

            <div className="flex flex-wrap gap-3">
              <Button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />
                {submitting
                  ? "Please wait..."
                  : editingId !== null
                  ? "Update Trustee"
                  : "Save Trustee"}
              </Button>

              {editingId !== null && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-xl border-gray-300 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* ================= TRUSTEE TABLE ================= */}

      <Card className="overflow-hidden rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-0">
          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-[#EAF5FF] p-6">
            <h2 className="text-2xl font-bold text-[#204B86]">
              Added Trustees
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage trustee information.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px]">
              <thead>
                <tr className="border-b bg-[#F0F8FF]">
                  <th className="px-6 py-4 text-left font-semibold">
                    PHOTO
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    NAME
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    DESIGNATION
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    MESSAGE
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      Loading trustees...
                    </td>
                  </tr>
                ) : currentTrustees.length > 0 ? (
                  currentTrustees.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b transition-colors hover:bg-[#F0F8FF]"
                    >
                      <td className="px-6 py-4">
                        <div className="h-12 w-12 overflow-hidden rounded-full border border-[#D7EAFB]">
                          <img
                            src={getTrusteePhotoUrl(
                              item.trustees_photo
                            )}
                            alt={item.trustees_name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </td>

                      <td className="px-6 py-4 font-medium text-[#204B86]">
                        {item.trustees_name}
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-[#EAF4FF] px-3 py-1 text-sm font-medium text-[#204B86]">
                          {item.trustees_designation}
                        </span>
                      </td>

                      <td className="max-w-[350px] px-6 py-4 text-sm text-gray-600">
                        <p className="line-clamp-2">
                          {item.trustees_message}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
                            onClick={() => handleEdit(item)}
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                            onClick={() => handleDelete(item.id)}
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
                      colSpan={5}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Users className="h-10 w-10 text-[#00A0E3]/50" />

                        <p className="font-medium">
                          No trustees added yet.
                        </p>

                        <p className="text-sm text-gray-400">
                          Add trustee details using the form above.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          {totalPages > 1 && (
            <div className="border-t px-6 py-4">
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

export default Trustee;
