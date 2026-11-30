
import React, { useEffect, useRef, useState } from "react";

import {
  Upload,
  Image as ImageIcon,
  Save,
  RotateCcw,
  PencilLine,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  getHomeAbout,
  saveHomeAbout,
  updateHomeAbout,
} from "@/services/homeAboutApi";

import { API_BASE_URL } from "@/config/constants";

// =====================================
// INTERFACES
// =====================================

interface HomeAboutData {
  id?: number;
  school_heading: string;
  content: string;
  school_photo?: string | null;
}

interface HomeAboutForm {
  schoolHeading: string;
  content: string;
}

const initialForm: HomeAboutForm = {
  schoolHeading: "",
  content: "",
};

// =====================================
// IMAGE URL
// =====================================

const getPhotoUrl = (filename?: string | null) => {
  if (!filename) return null;

  return `${API_BASE_URL}/files/${encodeURIComponent(filename)}`;
};

// =====================================
// HOME ABOUT COMPONENT
// =====================================

const HomeAbout: React.FC = () => {
  const photoRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [aboutData, setAboutData] = useState<HomeAboutData | null>(null);

  const [form, setForm] = useState<HomeAboutForm>(initialForm);

  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // =====================================
  // FETCH HOME ABOUT DATA
  // =====================================

  const fetchAbout = async () => {
    try {
      const res = await getHomeAbout();

      const responseData = res.data?.data ?? res.data;

      const record: HomeAboutData | null = Array.isArray(responseData)
        ? responseData[0] || null
        : responseData || null;

      setAboutData(record);

    } catch (error) {
      console.error("Failed to fetch Home About:", error);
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
    field: keyof HomeAboutForm,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
  };

  // =====================================
  // IMAGE UPLOAD
  // =====================================

  const handlePhotoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image size should not exceed 10 MB.");
      e.target.value = "";
      return;
    }

    setSelectedPhoto(file);

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result as string);
    };

    reader.readAsDataURL(file);

    setSaved(false);
  };

  // =====================================
  // EDIT HOME ABOUT
  // =====================================

  const handleEdit = () => {
    if (!aboutData) return;

    setForm({
      schoolHeading: aboutData.school_heading || "",
      content: aboutData.content || "",
    });

    setPhoto(
      aboutData.school_photo
        ? getPhotoUrl(aboutData.school_photo)
        : null
    );

    setSelectedPhoto(null);
    setSaved(false);

    if (photoRef.current) {
      photoRef.current.value = "";
    }

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // =====================================
  // RESET FORM
  // =====================================

  const handleReset = () => {
    setForm(initialForm);
    setPhoto(null);
    setSelectedPhoto(null);
    setSaved(false);

    if (photoRef.current) {
      photoRef.current.value = "";
    }
  };

  // =====================================
  // SAVE / UPDATE HOME ABOUT
  // =====================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.schoolHeading.trim() || !form.content.trim()) {
      alert("Please enter heading and content.");
      return;
    }

    if (!aboutData?.id && !selectedPhoto) {
      alert("Please select a Home About image.");
      return;
    }

    setSaving(true);
    setSaved(false);

    try {
      const data = new FormData();

      data.append("school_heading", form.schoolHeading.trim());
      data.append("content", form.content.trim());

      if (selectedPhoto) {
        data.append("school_photo", selectedPhoto);
      }

      if (aboutData?.id) {
        await updateHomeAbout(aboutData.id, data);
      } else {
        await saveHomeAbout(data);
      }

      // Refresh saved details
      await fetchAbout();

      // Clear form after successful save/update
      setForm(initialForm);
      setSelectedPhoto(null);
      setPhoto(null);
      setSaved(true);

      if (photoRef.current) {
        photoRef.current.value = "";
      }

      alert("Home About information saved successfully!");

    } catch (error) {
      console.error("Home About save failed:", error);
      alert("Failed to save Home About information.");
    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-gray-500">
          Loading Home About...
        </p>
      </div>
    );
  }

  // =====================================
  // UI
  // =====================================

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">

        {/* =====================================
            PAGE HEADER
        ===================================== */}

        <div className="mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

          <div className="relative">

            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

            <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

            {/* Decorative Dots */}
            <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
              {Array.from({ length: 12 }).map((_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
                />
              ))}
            </div>

            {/* Header Content */}
            <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

              <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

              {/* Icon */}
              <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
                <Home className="h-8 w-8 text-white" />
              </div>

              {/* Header Text */}
              <div className="min-w-0">

                <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
                  Admin Home Management
                </span>

                <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
                  Home About Management
                </h1>

                <p className="mt-1 text-sm text-slate-600">
                  Manage the About section displayed on your Home Page.
                </p>

              </div>

              {/* Book Decoration */}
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
        </div>

        {/* =====================================
            HOME ABOUT FORM
        ===================================== */}

        <form
          ref={formRef}
          onSubmit={handleSubmit}
        >

          <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

              {/* IMAGE UPLOAD */}

              <div className="flex flex-col items-center">

                <div
                  onClick={() => photoRef.current?.click()}
                  className="flex h-56 w-full max-w-[280px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#00A0E3]/40 bg-[#F0F8FF] transition hover:border-[#204B86]"
                >
                  {photo ? (
                    <img
                      src={photo}
                      alt="Home About"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-center">

                      <ImageIcon
                        size={55}
                        className="mx-auto text-[#00A0E3]"
                      />

                      <p className="mt-3 text-sm text-gray-500">
                        Click to upload image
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
                  className="mt-5 border-[#204B86] text-[#204B86] hover:bg-[#F0F8FF]"
                  onClick={() => photoRef.current?.click()}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Choose Image
                </Button>

                <p className="mt-2 text-xs text-gray-400">
                  Upload the Home About section image.
                </p>

              </div>

              {/* FORM FIELDS */}

              <div className="space-y-6 lg:col-span-2">

                {/* HEADING */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Heading
                  </label>

                  <input
                    type="text"
                    value={form.schoolHeading}
                    onChange={(e) =>
                      updateField("schoolHeading", e.target.value)
                    }
                    placeholder="Enter Home About heading"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"
                  />

                </div>

                {/* CONTENT */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    About Content
                  </label>

                  <textarea
                    rows={8}
                    value={form.content}
                    onChange={(e) =>
                      updateField("content", e.target.value)
                    }
                    placeholder="Enter short About content for Home Page"
                    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"
                  />

                </div>

                {/* BUTTONS */}

                <div className="flex flex-wrap justify-end gap-3 pt-3">

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={saving}
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>

                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white hover:bg-[#00A0E3]"
                  >
                    {saving ? (
                      "Saving..."
                    ) : aboutData?.id ? (
                      <>
                        <PencilLine className="mr-2 h-4 w-4" />
                        Update Home About
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Home About
                      </>
                    )}
                  </Button>

                </div>

                {saved && (
                  <p className="text-right text-sm font-medium text-green-600">
                    Home About saved successfully!
                  </p>
                )}

              </div>
            </div>
          </div>
        </form>

        {/* =====================================
            SAVED HOME ABOUT DETAILS
        ===================================== */}

        <div className="mt-8 overflow-hidden rounded-2xl border bg-white shadow-sm">

          {/* DETAILS HEADER */}

          <div className="border-b px-6 py-5">

            <h2 className="text-xl font-bold text-slate-900">
              Home About Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Current information displayed in the Home Page.
            </p>

          </div>

          {/* DETAILS CONTENT */}

          {aboutData ? (

            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start">

              {/* SAVED IMAGE */}

              {aboutData.school_photo ? (
                <img
                  src={getPhotoUrl(aboutData.school_photo) || ""}
                  alt="Home About"
                  className="h-32 w-full shrink-0 rounded-xl border object-cover sm:w-36"
                />
              ) : (
                <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl bg-gray-100 sm:w-36">
                  <ImageIcon className="h-10 w-10 text-gray-400" />
                </div>
              )}

              {/* CONTENT AREA */}

              <div className="min-w-0 flex-1">

                {/* HEADING + EDIT BUTTON */}

                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-lg font-bold text-[#204B86]">
                    {aboutData.school_heading}
                  </h3>

                  {/* EDIT BUTTON */}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleEdit}
                    className="shrink-0 border-[#00A0E3]/40 text-[#204B86] hover:bg-[#F0F8FF] hover:text-[#204B86]"
                  >
                    <PencilLine className="mr-1.5 h-4 w-4" />
                    Edit
                  </Button>

                </div>

                {/* DESCRIPTION */}

                <p className="text-sm leading-7 text-gray-600">
                  {aboutData.content}
                </p>

              </div>

            </div>

          ) : (

            <div className="py-10 text-center text-gray-500">
              No Home About information found.
            </div>

          )}

        </div>

      </div>
    </div>
  );
};

export default HomeAbout;
