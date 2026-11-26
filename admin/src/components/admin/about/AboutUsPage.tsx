import React, { useEffect, useRef, useState } from "react";
import {
  Upload,
  Building2,
  RotateCcw,
  Save,
  PencilLine,
  Trash2,
  Image as ImageIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  saveAbout,
  getAbout,
  updateAbout,
  deleteAbout,
} from "@/services/aboutApi";

import imageCompression from "browser-image-compression";

// =====================================
// INTERFACE
// =====================================

interface AboutData {
  id?: number;
  school_name: string;
  quote: string;
  content: string;
  vision: string;
  mission: string;
  school_photo: string;
}

const initialForm = {
  schoolName: "",
  quote: "",
  content: "",
  vision: "",
  mission: "",
};

// =====================================
// ABOUT COMPONENT
// =====================================

const About: React.FC = () => {
  const aboutPageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [saved, setSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [schoolPhoto, setSchoolPhoto] = useState<string | null>(null);
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [compressedPhoto, setCompressedPhoto] = useState<File | null>(null);

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState(initialForm);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // =====================================
  // IMAGE URL
  // =====================================

  const getImageUrl = (fileName: string) => {
    return `${API_BASE_URL}/files/${encodeURIComponent(fileName)}`;
  };

  // =====================================
  // FETCH ABOUT DATA
  // =====================================

  const fetchAbout = async () => {
    try {
      const res = await getAbout();
      setAboutData(res.data || null);
    } catch (error) {
      console.error("Failed to fetch About information:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // =====================================
  // UPDATE FORM FIELDS
  // =====================================

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
  };

  // =====================================
  // IMAGE UPLOAD AND COMPRESSION
  // =====================================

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
        const options = {
          maxSizeMB: 0.2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        };

        finalFile = await imageCompression(file, options);

        alert(
          `Image compressed from ${Math.round(
            file.size / 1024
          )}KB to ${Math.round(finalFile.size / 1024)}KB`
        );
      } catch (error) {
        console.error("Image compression failed:", error);
        alert("Failed to compress image.");
        return;
      }
    }

    setCompressedPhoto(finalFile);

    const reader = new FileReader();

    reader.onloadend = () => {
      setSchoolPhoto(reader.result as string);
    };

    reader.readAsDataURL(finalFile);

    setSaved(false);
  };

  // =====================================
  // RESET FORM
  // =====================================

  const handleReset = () => {
    if (isEditing && aboutData) {
      setForm({
        schoolName: aboutData.school_name || "",
        quote: aboutData.quote || "",
        content: aboutData.content || "",
        vision: aboutData.vision || "",
        mission: aboutData.mission || "",
      });

      setSchoolPhoto(
        aboutData.school_photo
          ? getImageUrl(aboutData.school_photo)
          : null
      );
    } else {
      setForm(initialForm);
      setSchoolPhoto(null);
    }

    setCompressedPhoto(null);
    setSaved(false);

    if (photoRef.current) {
      photoRef.current.value = "";
    }
  };

  // =====================================
  // SAVE / UPDATE ABOUT
  // =====================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.schoolName.trim()) {
      alert("Please enter school name.");
      return;
    }

    if (!form.content.trim()) {
      alert("Please enter About content.");
      return;
    }

    if (!isEditing && !compressedPhoto) {
      alert("Please upload school photo.");
      return;
    }

    setSaving(true);

    try {
      const data = new FormData();

      if (aboutData?.id) {
        data.append("id", String(aboutData.id));
      }

      data.append("schoolName", form.schoolName);
      data.append("quote", form.quote);
      data.append("content", form.content);
      data.append("vision", form.vision);
      data.append("mission", form.mission);

      data.append(
        "oldPhoto",
        aboutData?.school_photo || ""
      );

      if (compressedPhoto) {
        data.append("photo", compressedPhoto);
      }

      if (isEditing) {
        await updateAbout(data);
      } else {
        await saveAbout(data);
      }

      await fetchAbout();

      setForm(initialForm);
      setSchoolPhoto(null);
      setCompressedPhoto(null);

      if (photoRef.current) {
        photoRef.current.value = "";
      }

      setIsEditing(false);
      setSaved(true);

      alert(
        isEditing
          ? "School About information updated successfully!"
          : "School About information saved successfully!"
      );
    } catch (error) {
      console.error("About save failed:", error);
      alert("Failed to save School About information.");
    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // EDIT ABOUT
  // =====================================

  const handleEdit = () => {
    if (!aboutData) return;

    setForm({
      schoolName: aboutData.school_name || "",
      quote: aboutData.quote || "",
      content: aboutData.content || "",
      vision: aboutData.vision || "",
      mission: aboutData.mission || "",
    });

    setSchoolPhoto(
      aboutData.school_photo
        ? getImageUrl(aboutData.school_photo)
        : null
    );

    setCompressedPhoto(null);
    setIsEditing(true);
    setSaved(false);

    if (photoRef.current) {
      photoRef.current.value = "";
    }

    setTimeout(() => {
      aboutPageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // =====================================
  // DELETE ABOUT
  // =====================================

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this School About information?"
    );

    if (!confirmed) return;

    try {
      await deleteAbout();

      setAboutData(null);
      setForm(initialForm);
      setSchoolPhoto(null);
      setCompressedPhoto(null);

      setSaved(false);
      setIsEditing(false);

      if (photoRef.current) {
        photoRef.current.value = "";
      }

      alert("School About information deleted successfully.");
    } catch (error) {
      console.error("About delete failed:", error);
      alert("Failed to delete School About information.");
    }
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#00A0E3]/20 border-t-[#204B86]" />
          <p className="mt-3 text-sm font-medium text-[#204B86]">
            Loading About information...
          </p>
        </div>
      </div>
    );
  }

  // =====================================
  // UI
  // =====================================

  return (
    <div
      ref={aboutPageRef}
      className="min-h-screen bg-gray-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-6">

        {/* HEADER */}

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

          <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

            <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

            <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
              <Building2 className="h-8 w-8 text-white" />
            </div>

            <div className="min-w-0">
              <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
                Admin About Management
              </span>

             <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
                About Management
              </h1>

              <p className="mt-1 text-sm text-slate-600">
                Manage your school about information.
              </p>
            </div>

            {/* OPEN BOOK DECORATION */}

            <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

              <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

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
        </div>

        {/* ABOUT FORM */}

        <form
          ref={formRef}
          onSubmit={handleSubmit}
        >
          <div className="rounded-2xl border border-[#00A0E3]/10 bg-white p-5 shadow-sm sm:p-7">

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

              {/* SCHOOL IMAGE UPLOAD */}

              <div className="flex flex-col items-center">

                <div
                  onClick={() => photoRef.current?.click()}
                  className="flex h-56 w-56 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#00A0E3]/50 bg-[#F0F8FF] transition hover:border-[#204B86] hover:bg-[#EAF5FF]"
                >
                  {schoolPhoto ? (
                    <img
                      src={schoolPhoto}
                      alt="School"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <ImageIcon
                        size={60}
                        className="mx-auto text-[#00A0E3]"
                      />

                      <p className="mt-3 text-sm font-medium text-[#204B86]">
                        Click to upload school photo
                      </p>
                    </div>
                  )}
                </div>

                <input
                  ref={photoRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5 border-[#204B86] text-[#204B86] hover:bg-[#F0F8FF] hover:text-[#204B86]"
                  onClick={() => photoRef.current?.click()}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Choose School Image
                </Button>

                <p className="mt-2 text-center text-xs text-gray-400">
                  Upload your school image.
                </p>

                <p className="mt-1 text-center text-xs text-gray-400">
                  Images above 200KB will be compressed.
                </p>
              </div>

              {/* FORM FIELDS */}

              <div className="space-y-5 lg:col-span-2">

                {/* SCHOOL NAME */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    School Name
                  </label>

                  <input
                    type="text"
                    value={form.schoolName}
                    onChange={(e) =>
                      updateField("schoolName", e.target.value)
                    }
                    placeholder="Enter School Name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  />
                </div>

                {/* QUOTE */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Quote
                  </label>

                  <input
                    type="text"
                    value={form.quote}
                    onChange={(e) =>
                      updateField("quote", e.target.value)
                    }
                    placeholder="Enter School Quote"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  />
                </div>

                {/* ABOUT */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    About School
                  </label>

                  <textarea
                    rows={6}
                    value={form.content}
                    onChange={(e) =>
                      updateField("content", e.target.value)
                    }
                    placeholder="Enter About School"
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  />
                </div>

                {/* VISION */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Vision
                  </label>

                  <textarea
                    rows={4}
                    value={form.vision}
                    onChange={(e) =>
                      updateField("vision", e.target.value)
                    }
                    placeholder="Enter Vision"
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  />
                </div>

                {/* MISSION */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Mission
                  </label>

                  <textarea
                    rows={4}
                    value={form.mission}
                    onChange={(e) =>
                      updateField("mission", e.target.value)
                    }
                    placeholder="Enter Mission"
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  />
                </div>

                {/* BUTTONS */}

                <div className="flex flex-wrap justify-end gap-3 border-t border-[#00A0E3]/10 pt-5">

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={saving}
                    className="border-[#204B86]/30 text-[#204B86] hover:bg-[#F0F8FF] hover:text-[#204B86]"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>

                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white shadow-sm transition hover:bg-[#00A0E3]"
                  >
                    {saving ? (
                      "Saving..."
                    ) : isEditing ? (
                      <>
                        <PencilLine className="mr-2 h-4 w-4" />
                        Update About
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save About
                      </>
                    )}
                  </Button>
                </div>

                {saved && (
                  <p className="text-right text-sm font-medium text-green-600">
                    Saved Successfully!
                  </p>
                )}

              </div>
            </div>
          </div>
        </form>

        {/* ADDED ABOUT DETAILS */}

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#00A0E3]/10 bg-white shadow-sm">

          {/* TABLE HEADER */}

          <div className="border-b border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] to-white px-5 py-5 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9EDFF] text-[#204B86]">
                <Building2 className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#14284B]">
                  Added About Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage saved school about information.
                </p>
              </div>
            </div>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="min-w-full">

              <thead className="bg-[#F0F8FF]">
                <tr className="text-left text-sm font-semibold text-[#204B86]">
                  <th className="px-6 py-4">PHOTO</th>
                  <th className="px-6 py-4">SCHOOL NAME</th>
                  <th className="px-6 py-4">QUOTE</th>
                  <th className="px-6 py-4">VISION</th>
                  <th className="px-6 py-4">MISSION</th>
                  <th className="px-6 py-4 text-center">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {aboutData ? (
                  <tr className="border-t border-[#00A0E3]/10 transition hover:bg-[#F0F8FF]/70">

                    {/* PHOTO */}

                    <td className="px-6 py-5">
                      {aboutData.school_photo ? (
                        <img
                          src={getImageUrl(aboutData.school_photo)}
                          alt="School"
                          className="h-20 w-20 rounded-xl border border-[#00A0E3]/20 object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#F0F8FF]">
                          <Building2 className="h-8 w-8 text-[#00A0E3]" />
                        </div>
                      )}
                    </td>

                    {/* SCHOOL NAME */}

                    <td className="px-6 py-5 font-semibold text-[#204B86]">
                      {aboutData.school_name}
                    </td>

                    {/* QUOTE */}

                    <td className="max-w-xs px-6 py-5 text-sm text-gray-600">
                      <p className="line-clamp-2">
                        {aboutData.quote}
                      </p>
                    </td>

                    {/* VISION */}

                    <td className="max-w-xs px-6 py-5 text-sm text-gray-600">
                      <p className="line-clamp-3">
                        {aboutData.vision}
                      </p>
                    </td>

                    {/* MISSION */}

                    <td className="max-w-xs px-6 py-5 text-sm text-gray-600">
                      <p className="line-clamp-3">
                        {aboutData.mission}
                      </p>
                    </td>

                    {/* ACTIONS */}

                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center gap-2">

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#F0F8FF] hover:text-[#204B86]"
                          onClick={handleEdit}
                        >
                          <PencilLine className="mr-1.5 h-4 w-4" />
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={handleDelete}
                        >
                          <Trash2 className="mr-1.5 h-4 w-4" />
                          Delete
                        </Button>

                      </div>
                    </td>
                  </tr>
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-12 text-center"
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F0F8FF]">
                          <ImageIcon className="h-7 w-7 text-[#00A0E3]" />
                        </div>

                        <p className="mt-3 font-semibold text-[#204B86]">
                          No About information found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Add your school About information using the form above.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;