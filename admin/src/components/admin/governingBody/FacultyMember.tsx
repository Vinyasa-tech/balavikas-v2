import {
  User,
  Upload,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import imageCompression from "browser-image-compression";

import {
  getFaculty,
  saveFaculty,
  updateFaculty,
  deleteFaculty,
} from "@/services/facultyApi";

import { API_BASE_URL } from "@/config/constants";
import Pagination from "@/components/admin/pagination/Pagination";
const FacultyMember = () => {
  const facultyPageRef = useRef<HTMLDivElement>(null);
  const [photoPreview, setPhotoPreview] =
    useState<string | null>(null);

  const photoRef =
    useRef<HTMLInputElement | null>(null);

  const [facultyMembers, setFacultyMembers] =
    useState<any[]>([]);

    const [currentPage, setCurrentPage] = useState(1);
const membersPerPage = 5;

const totalPages = Math.ceil(
  facultyMembers.length / membersPerPage
);

const startIndex = (currentPage - 1) * membersPerPage;

const currentFacultyMembers = facultyMembers.slice(
  startIndex,
  startIndex + membersPerPage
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

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [oldPhoto, setOldPhoto] =
    useState("");

const [formData, setFormData] = useState({
  faculty_quote: "",
  faculty_photo: null as File | null,
});

  // ==============================
  // IMAGE CHANGE
  // ==============================

  const handlePhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    let finalFile = file;

    // Compress image if larger than 200KB
    if (file.size > 200 * 1024) {
      try {
        const options = {
          maxSizeMB: 0.2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        };

        finalFile = await imageCompression(
          file,
          options
        );

        alert(
          `Image compressed from ${Math.round(
            file.size / 1024
          )}KB to ${Math.round(
            finalFile.size / 1024
          )}KB`
        );
      } catch (error) {
        console.log(error);
        alert("Image compression failed");
        return;
      }
    }

    setFormData({
      ...formData,
     faculty_photo: finalFile
    });

    setPhotoPreview(
      URL.createObjectURL(finalFile)
    );
  };

  // ==============================
  // SUBMIT
  // ==============================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!formData.faculty_photo && !editingId) {
      alert("Please upload faculty image");
      return;
    }

    if (!formData.faculty_quote.trim()) {
      alert("Please enter faculty quote");
      return;
    }

    try {
      const data = new FormData();

      data.append(
  "faculty_quote",
  formData.faculty_quote
);

if (formData.faculty_photo) {
  data.append(
    "faculty_photo",
    formData.faculty_photo
  );
}

data.append(
  "oldPhoto",
  oldPhoto
);

      if (editingId) {
        await updateFaculty(
          editingId,
          data
        );

        alert("Faculty Updated");
      } else {
        await saveFaculty(data);

        alert("Faculty Saved");
      }

      await fetchFaculty();
      setCurrentPage(1);
      // Reset
      setEditingId(null);
      setOldPhoto("");
      setPhotoPreview(null);

      setFormData({
        faculty_quote: "",
        faculty_photo: null,
      });

      if (photoRef.current) {
        photoRef.current.value = "";
      }

    } catch (error) {
      console.log(error);
      alert("Save Failed");
    }
  };

  // ==============================
  // FETCH
  // ==============================

  const fetchFaculty = async () => {
    try {
      const res = await getFaculty();

      setFacultyMembers(
        res.data
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  // ==============================
  // UI
  // ==============================

  return (
   <div
  ref={facultyPageRef}
  className="space-y-8 p-2 sm:p-4"
>

      {/* HEADER */}
      {/* ================= FACULTY HEADER ================= */}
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

  {/* Large subtle open-book decoration */}
  <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

    {/* Soft blue background circle */}
    <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

    {/* Open book silhouette */}
    <div className="pointer-events-none absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">
      <svg
        viewBox="0 0 140 110"
        className="relative h-36 w-40 text-[#204B86] opacity-[0.09]"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Left page */}
        <path d="M8 22 C28 14 48 19 68 32 L68 91 C48 78 28 73 8 81 Z" />

        {/* Right page */}
        <path d="M72 32 C92 19 112 14 132 22 L132 81 C112 73 92 78 72 91 Z" />

        {/* Center spine */}
        <path d="M68 32 Q70 29 72 32 L72 91 Q70 88 68 91 Z" />

        {/* Bottom page edges */}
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

    {/* Icon */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <User className="h-8 w-8 text-white" />
    </div>

    {/* Header text */}
    <div className="min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Faculty Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Faculty Member
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Add and manage faculty image and quote.
      </p>
    </div>

  </div>
</div>

      {/* FORM */}
      <Card className="rounded-3xl">

        <CardContent className="p-6">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div className="grid gap-6 md:grid-cols-3">

              {/* PHOTO */}
              <div className="flex flex-col items-center">

                <div
                  onClick={() =>
                    photoRef.current?.click()
                  }
                  className="flex h-30 w-30 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#00A0E3] bg-[#EAF4FF] transition-all hover:bg-[#DCEEFF]"          >

                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Faculty"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-10 w-10 text-[#00A0E3]" />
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
                  onClick={() =>
                    photoRef.current?.click()
                  }
                  className="mt-3 flex items-center gap-1 text-sm font-medium text-[#204B86] hover:text-[#00A0E3]"    >
                  <Upload size={16} />
                  Upload Faculty Image
                </button>

              </div>

              {/* QUOTE */}
              <div className="col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Faculty Quote
                </label>

                <textarea
                  rows={6}
                  placeholder="Enter faculty quote"
                  value={formData.faculty_quote}
                  onChange={(e) =>
                    setFormData({
  ...formData,
  faculty_quote: e.target.value,
})
                  }
                 className="min-h-[150px] w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"  />

              </div>

            </div>

            {/* SAVE */}
          <Button
  type="submit"
  className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]"
>
  <Save className="mr-2 h-4 w-4" />
  {editingId ? "Update Faculty" : "Save Faculty"}
</Button>

          </form>

        </CardContent>

      </Card>

      {/* TABLE */}
      <Card className="rounded-3xl">

        <CardContent className="p-0">

          <div className="border-b p-6">

            <h2 className="text-2xl font-bold text-slate-900">
              Added Faculty Members
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage faculty image and quote.
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[800px]">

              <thead>

              <tr className="border-b bg-[#F0F8FF]">

                  <th className="px-6 py-4 text-left font-semibold">
                    PHOTO
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    QUOTE
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    ACTION
                  </th>

                </tr>

              </thead>

              <tbody>

                {currentFacultyMembers.map(
  (item: any) => (

                    <tr
                      key={item.id}
                      className="border-b transition-colors hover:bg-[#F0F8FF]"
                    >

                      {/* PHOTO */}
                      <td className="px-6 py-4">
  <div className="h-16 w-16 overflow-hidden rounded-xl border">
    <img
      src={`${API_BASE_URL}/files/${encodeURIComponent(
        item.faculty_photo
      )}`}
      alt="Faculty"
      className="h-full w-full object-cover"
    />
  </div>
</td>
                     <td className="max-w-xl px-6 py-4">
  {item.faculty_quote}
</td>

                      {/* ACTION */}
                      <td className="px-6 py-4">

                        <div className="flex gap-3">

                          {/* EDIT */}
                          <Button
                            type="button"
                            variant="outline"
                           className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
                            onClick={() => {

  setFormData({
    faculty_quote: item.faculty_quote,
    faculty_photo: null,
  });

  setEditingId(
    String(item.id)
  );

  setOldPhoto(
    item.faculty_photo
  );

  setPhotoPreview(
    `${API_BASE_URL}/files/${encodeURIComponent(
      item.faculty_photo
    )}`
  );

 setTimeout(() => {
  facultyPageRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 100);

}}
>
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          {/* DELETE */}
                          <Button
                            type="button"
                            variant="outline"
                            className="border-red-300 text-red-600"
                            onClick={async () => {

                              if (
                                window.confirm(
                                  "Delete Faculty?"
                                )
                              ) {

                                await deleteFaculty(
                                  String(item.id)
                                );

                                await fetchFaculty();

                              }

                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>

                        </div>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>
          <div className="border-t px-6 py-4">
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

export default FacultyMember;