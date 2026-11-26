
import React, { useEffect, useRef, useState } from "react";

import {
  getCarousel,
  getCarouselById,
  saveCarousel,
  updateCarousel,
  deleteCarousel,
} from "@/services/carouselApi";

import {
  Images,
  Upload,
  Save,
  PencilLine,
  Trash2,
  X,
} from "lucide-react";

import { API_BASE_URL } from "@/config/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Pagination from "@/components/admin/pagination/Pagination";

const CarouselSettings = () => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const carouselPageRef = useRef<HTMLDivElement>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [carouselData, setCarouselData] = useState<any[]>([]);
  const [oldImage, setOldImage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const imagesPerPage = 10;

  const totalPages = Math.ceil(carouselData.length / imagesPerPage);

  const startIndex = (currentPage - 1) * imagesPerPage;

  const currentCarouselData = carouselData.slice(
    startIndex,
    startIndex + imagesPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const loadCarousel = async () => {
    try {
      setIsLoading(true);

      const res = await getCarousel();
      setCarouselData(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      alert("Unable to load carousel images.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCarousel();
  }, []);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  const resetForm = () => {
    setEditingId(null);
    setImagePreview(null);
    setImageFile(null);
    setOldImage("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  
const handleImageChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];

  if (!file) return;

  // Accept any browser-supported image format
  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image file.");
    e.target.value = "";
    return;
  }

  // Optional: maximum upload size of 10 MB
  if (file.size > 10 * 1024 * 1024) {
    alert("Image size should not exceed 10 MB.");
    e.target.value = "";
    return;
  }

  const objectUrl = URL.createObjectURL(file);

  setImageFile(file);
  setImagePreview(objectUrl);
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imageFile && !editingId) {
      alert("Please select a carousel image.");
      return;
    }

    try {
      setIsSaving(true);

      const data = new FormData();

      if (imageFile) {
        data.append("carouselImage", imageFile);
      }

      if (editingId) {
        data.append("oldImage", oldImage);

        await updateCarousel(editingId, data);
        alert("Carousel image updated successfully.");
      } else {
        await saveCarousel(data);
        alert("Carousel image saved successfully.");
      }

      resetForm();
      await loadCarousel();
    } catch (err: any) {
      console.error(err);

      alert(
        err?.response?.data?.message || "Something went wrong."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (id: number) => {
    try {
      const res = await getCarouselById(id);

      setEditingId(res.data.id);
      setOldImage(res.data.carousel_image);

      setImagePreview(
        `${API_BASE_URL}/files/${encodeURIComponent(
          res.data.carousel_image
        )}`
      );

      setImageFile(null);

      if (fileRef.current) {
        fileRef.current.value = "";
      }

      setTimeout(() => {
        carouselPageRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err) {
      console.error(err);
      alert("Unable to load carousel image.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this carousel image?")) {
      return;
    }

    try {
      await deleteCarousel(id);

      alert("Carousel image deleted successfully.");
      await loadCarousel();
    } catch (err) {
      console.error(err);
      alert("Unable to delete carousel image.");
    }
  };

  return (
    <div
      ref={carouselPageRef}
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
      <Images className="h-8 w-8 text-white" />
    </div>

    {/* TITLE */}
    <div className="relative z-10 min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Website Banner Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Carousel Settings
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Upload and manage homepage carousel banner images.
      </p>
    </div>
  </div>
</div>

      {/* Upload Form */}
      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] shadow-sm">
           <CardContent className="p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#14284B]">
              {editingId ? "Update Carousel Image" : "Upload Carousel Image"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a high-quality banner image for your homepage.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-[#14284B]">
                Carousel Image
              </label>

              <div
                onClick={() => fileRef.current?.click()}
                className="group relative flex aspect-[1920/650] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#B9D9F2] bg-[#F5FAFF] transition hover:border-[#00A0E3] hover:bg-[#EFF8FF]"
              >
                {imagePreview ? (
                  <>
                    <img
                      src={imagePreview}
                      alt="Carousel preview"
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-[#14284B]/40 opacity-0 transition group-hover:opacity-100">
                      <div className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#204B86] shadow">
                        Change Image
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="px-4 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E2F2FF] text-[#00A0E3]">
                      <Images className="h-7 w-7" />
                    </div>

                    <p className="font-semibold text-[#204B86]">
                      Click to Upload Carousel Image
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Recommended Size:
                      <span className="ml-1 font-semibold text-[#00A0E3]">
                        1920 × 650 px
                      </span>
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Aspect Ratio: 1920:650 · JPG, PNG, WEBP
                    </p>
                  </div>
                )}
              </div>

         <input
  hidden
  ref={fileRef}
  type="file"
  accept="image/*"
  onChange={handleImageChange}
/>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileRef.current?.click()}
                  className="rounded-lg border-[#B9D9F2] text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EFF8FF]"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Choose Image
                </Button>

                {imagePreview && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                    className="rounded-lg border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <X className="mr-2 h-4 w-4" />
                    {editingId ? "Cancel Editing" : "Remove Image"}
                  </Button>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 border-t border-[#E7F1FA] pt-5">
              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-6 text-white shadow-sm transition hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />
                {isSaving
                  ? "Please wait..."
                  : editingId
                  ? "Update Carousel Image"
                  : "Save Carousel Image"}
              </Button>

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-lg border-[#D7EAFB] text-slate-600 hover:bg-[#F0F8FF]"
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Added Carousel Images */}
      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] shadow-sm">
    
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7F1FA] p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-[#14284B] sm:text-xl">
                Added Carousel Images
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View, edit and manage your homepage banners.
              </p>
            </div>

            <span className="rounded-full bg-[#EAF5FF] px-3 py-1.5 text-xs font-semibold text-[#204B86]">
              Total Images: {carouselData.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-wider text-[#204B86]">
                    IMAGE
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold tracking-wider text-[#204B86]">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={2}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      Loading carousel images...
                    </td>
                  </tr>
                ) : carouselData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={2}
                      className="py-12 text-center"
                    >
                      <div className="flex flex-col items-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#00A0E3]">
                          <Images className="h-6 w-6" />
                        </div>

                        <p className="font-semibold text-[#204B86]">
                          No Carousel Images Found
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Upload your first homepage banner image.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  currentCarouselData.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition hover:bg-[#F7FBFF]"
                    >
                      <td className="px-6 py-4">
                        <img
                          src={`${API_BASE_URL}/files/${encodeURIComponent(
                            item.carousel_image
                          )}`}
                          alt="Carousel banner"
                          className="h-[70px] w-[220px] rounded-lg border border-[#D7EAFB] object-cover shadow-sm"
                        />
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(item.id)}
                            className="rounded-lg border-[#B9D9F2] text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EFF8FF]"
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50"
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

          {/* Pagination */}
          {carouselData.length > imagesPerPage && (
            <div className="border-t border-[#E7F1FA] px-5 py-4 sm:px-6">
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

export default CarouselSettings;
