
import React, { useEffect, useRef, useState } from "react";

import {
  ImageIcon,
  Upload,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import {
  saveLogo,
  getLogo,
  updateLogo,
  deleteLogo,
} from "@/services/logoApi";

import { API_BASE_URL } from "@/config/constants";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import imageCompression from "browser-image-compression";

const LogoSettings: React.FC = () => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const logoPageRef = useRef<HTMLDivElement>(null);

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const [schoolName, setSchoolName] = useState("");
  const [location, setLocation] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [logoData, setLogoData] = useState<any[]>([]);
  const [oldLogo, setOldLogo] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ================= FETCH LOGOS =================

  const fetchLogos = async () => {
    try {
      setIsLoading(true);

      const res = await getLogo();

      setLogoData(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Fetch Logo Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogos();
  }, []);

  // ================= RESET FORM =================

  const resetForm = () => {
    setSchoolName("");
    setLocation("");
    setLogoPreview(null);
    setLogoFile(null);
    setEditingId(null);
    setOldLogo("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  // ================= IMAGE COMPRESSION =================

  const handleLogoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    let finalFile = file;

    if (file.size > 200 * 1024) {
      try {
        const originalSize = file.size;

        const options = {
          maxSizeMB: 0.2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        };

        finalFile = await imageCompression(file, options);

        alert(
          `Logo compressed successfully!\n\n` +
          `Original size: ${Math.round(originalSize / 1024)} KB\n` +
          `Compressed size: ${Math.round(finalFile.size / 1024)} KB`
        );
      } catch (error) {
        console.error("Logo compression failed:", error);
        alert("Failed to compress logo.");
        return;
      }
    } else {
      alert(
        `Logo size is already below 200 KB.\n\n` +
        `Logo size: ${Math.round(file.size / 1024)} KB`
      );
    }

    setLogoFile(finalFile);
    setLogoPreview(URL.createObjectURL(finalFile));
  };

  // ================= SAVE / UPDATE =================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!schoolName.trim()) {
      alert("School Name is required.");
      return;
    }

    if (!location.trim()) {
      alert("Location is required.");
      return;
    }

    if (!editingId && !logoFile) {
      alert("Please upload a school logo.");
      return;
    }

    try {
      setIsSaving(true);

      const formData = new FormData();

      formData.append("schoolName", schoolName.trim());
      formData.append("location", location.trim());

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      if (editingId && !logoFile) {
        formData.append("oldLogo", oldLogo);
      }

      if (editingId) {
        await updateLogo(String(editingId), formData);
        alert("Logo Updated Successfully");
      } else {
        await saveLogo(formData);
        alert("Logo Saved Successfully");
      }

      resetForm();
      await fetchLogos();
    } catch (error: any) {
      console.error("Save Logo Error:", error);

      alert(
        error?.response?.data?.message ||
        "Something went wrong."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ================= EDIT LOGO =================

  const handleEdit = (item: any) => {
    setSchoolName(item.school_name || "");
    setLocation(item.location || "");
    setOldLogo(item.logo_url || "");
    setLogoFile(null);

    setLogoPreview(
      item.logo_url
        ? `${API_BASE_URL}/files/${encodeURIComponent(item.logo_url)}`
        : null
    );

    setEditingId(item.id);

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    setTimeout(() => {
      logoPageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ================= DELETE LOGO =================

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete Logo Settings?")) return;

    try {
      await deleteLogo(String(id));

      if (editingId === id) {
        resetForm();
      }

      alert("Logo Deleted Successfully");
      await fetchLogos();
    } catch (error: any) {
      console.error("Delete Logo Error:", error);

      alert(
        error?.response?.data?.message ||
        "Failed to delete logo."
      );
    }
  };

  return (
    <div
      ref={logoPageRef}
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
      <ImageIcon className="h-8 w-8 text-white" />
    </div>

    {/* TITLE */}
    <div className="relative z-10 min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Website Logo Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Logo Settings
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Manage school logo, name and location.
      </p>
    </div>
  </div>
</div>

      {/* ================= LOGO FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
  <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update Logo Details" : "Add Logo Details"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Upload your school logo and enter the school information.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            <div className="grid items-center gap-8 md:grid-cols-3">

              {/* LOGO UPLOAD */}

              <div className="flex flex-col items-center">

                <div
                  onClick={() => fileRef.current?.click()}
                  className="group flex h-36 w-36 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#00A0E3]/40 bg-[#F0F8FF] transition hover:border-[#204B86] hover:bg-[#EAF4FF]"
                >
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Logo Preview"
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#00A0E3]">
                      <ImageIcon className="h-10 w-10" />
                      <span className="text-xs font-medium text-[#204B86]">
                        Logo Preview
                      </span>
                    </div>
                  )}
                </div>

                <input
                  hidden
                  type="file"
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleLogoChange}
                />

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="mt-3 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-[#204B86] transition hover:bg-[#EAF4FF]"
                >
                  <Upload size={16} className="text-[#00A0E3]" />
                  {logoPreview ? "Change Logo" : "Upload Logo"}
                </button>

                <p className="mt-1 text-[11px] text-slate-400">
                  Recommended size: Below 200 KB
                </p>
              </div>

              {/* SCHOOL DETAILS */}

              <div className="col-span-2 space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    School Name
                  </label>

                  <Input
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Enter School Name"
                    className="h-11 rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Location
                  </label>

                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter Location"
                    className="h-11 rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

              </div>
            </div>

            {/* BUTTONS */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-[#E7F1FA] pt-5">

              {editingId && (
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
                  : editingId
                  ? "Update Logo Settings"
                  : "Save Logo Settings"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* ================= ADDED LOGO SETTINGS ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">

            <h2 className="text-xl font-bold text-[#14284B]">
              Added Logo Settings
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage school logo details.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    LOGO
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    SCHOOL NAME
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    LOCATION
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>

                {isLoading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-10 text-center text-sm text-slate-500"
                    >
                      Loading logo settings...
                    </td>
                  </tr>
                ) : logoData.length > 0 ? (
                  logoData.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >
                      <td className="px-6 py-4">
                        <img
                          src={`${API_BASE_URL}/files/${encodeURIComponent(item.logo_url)}`}
                          alt={item.school_name}
                          className="h-14 w-14 rounded-xl border border-[#D7EAFB] bg-white object-contain p-1"
                        />
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-[#14284B]">
                        {item.school_name}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {item.location}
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
                      colSpan={4}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Logo Settings Found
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

export default LogoSettings;
