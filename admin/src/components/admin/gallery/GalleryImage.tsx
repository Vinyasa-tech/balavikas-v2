
import React, { useState, useEffect, useRef } from "react";
import {
  ImagePlus,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import imageCompression from "browser-image-compression";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Pagination from "@/components/admin/pagination/Pagination";

import { getGalleryCategory } from "@/services/galleryCategoryApi";

import {
  saveGalleryImage,
  getGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from "@/services/galleryImageApi";

import { API_BASE_URL } from "@/config/constants";

const GalleryImage = () => {
  const imageRef = useRef<HTMLInputElement | null>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [oldImage, setOldImage] = useState("");

  const [categories, setCategories] = useState<any[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSaving, setIsSaving] = useState(false);

  const imagesPerPage = 10;

  const totalPages = Math.ceil(images.length / imagesPerPage);

  const startIndex = (currentPage - 1) * imagesPerPage;

  const currentImages = images.slice(
    startIndex,
    startIndex + imagesPerPage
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

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: null as File | null,
  });

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      const res = await getGalleryCategory();
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH IMAGES
  const fetchImages = async () => {
    try {
      const res = await getGalleryImage();
      setImages(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchImages();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      image: null,
    });

    setImagePreview(null);
    setEditingId(null);
    setOldImage("");

    if (imageRef.current) {
      imageRef.current.value = "";
    }
  };

  // HANDLE IMAGE UPLOAD
  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    const img = new Image();

    img.onload = async () => {
      let compressedFile = file;

      if (file.size > 200 * 1024) {
        try {
          const originalSize = file.size;

          const options = {
            maxSizeMB: 0.2,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
          };

          compressedFile = await imageCompression(file, options);

          alert(
            `Gallery image compressed successfully!\n\n` +
            `Original size: ${Math.round(originalSize / 1024)} KB\n` +
            `Compressed size: ${Math.round(compressedFile.size / 1024)} KB`
          );
        } catch (error) {
          console.error("Image compression failed:", error);
          alert("Failed to compress gallery image.");
          return;
        }
      } else {
        alert(
          `Image size is already below 200 KB.\n\n` +
          `Image size: ${Math.round(file.size / 1024)} KB`
        );
      }

      setFormData((prev) => ({
        ...prev,
        image: compressedFile,
      }));

      setImagePreview(URL.createObjectURL(compressedFile));
    };

    img.onerror = () => {
      alert("Unable to read the selected image.");
      e.target.value = "";
    };

    img.src = URL.createObjectURL(file);
  };

  // SAVE / UPDATE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Image title is required.");
      return;
    }

    if (!formData.category) {
      alert("Please select a gallery category.");
      return;
    }

    if (!editingId && !formData.image) {
      alert("Please upload a gallery image.");
      return;
    }

    try {
      setIsSaving(true);

      const data = new FormData();

      data.append("title", formData.title.trim());
      data.append("galleryCategoryName", formData.category);
      data.append("description", formData.description);

      if (formData.image) {
        data.append("image", formData.image);
      }

      data.append("oldImage", oldImage);

      if (editingId) {
        await updateGalleryImage(String(editingId), data);
        alert("Gallery Image Updated Successfully");
      } else {
        await saveGalleryImage(data);
        alert("Gallery Image Saved Successfully");
      }

      await fetchImages();
      resetForm();
    } catch (error) {
      console.log(error);
      alert("Failed to save image.");
    } finally {
      setIsSaving(false);
    }
  };

  // EDIT
  const handleEdit = (item: any) => {
    setFormData({
      title: item.title,
      category: item.gallery_category_name,
      description: item.description || "",
      image: null,
    });

    setEditingId(item.id);
    setOldImage(item.image_url);

    setImagePreview(
      `${API_BASE_URL}/files/${encodeURIComponent(item.image_url)}`
    );

    if (imageRef.current) {
      imageRef.current.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmDelete) return;

    try {
      await deleteGalleryImage(String(id));

      if (editingId === id) {
        resetForm();
      }

      alert("Gallery Image Deleted Successfully");
      await fetchImages();
    } catch (error) {
      console.log(error);
      alert("Failed to delete image.");
    }
  };

  return (
    <div className="space-y-6 p-2 sm:p-4">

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
            <ImagePlus className="h-8 w-8 text-white" />
          </div>

          {/* TITLE */}
          <div className="relative z-10 min-w-0">
            <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
              Gallery Management
            </span>

            <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
              Gallery Images
            </h1>

            <p className="mt-1 text-sm text-slate-600">
              Upload and manage your school gallery images.
            </p>
          </div>
        </div>
      </div>

      {/* ================= UPLOAD FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update Gallery Image" : "Upload Gallery Image"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add an image, select its category and enter the details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid items-start gap-8 md:grid-cols-3">

              {/* IMAGE UPLOAD */}
              <div className="flex flex-col items-center">

                <div
                  onClick={() => imageRef.current?.click()}
                  className="group flex h-36 w-36 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#00A0E3]/40 bg-[#F0F8FF] transition hover:border-[#204B86] hover:bg-[#EAF4FF]"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Gallery Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#00A0E3]">
                      <ImagePlus className="h-10 w-10" />
                      <span className="text-xs font-medium text-[#204B86]">
                        Image Preview
                      </span>
                    </div>
                  )}
                </div>

                <input
                  hidden
                  ref={imageRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                <button
                  type="button"
                  onClick={() => imageRef.current?.click()}
                  className="mt-3 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-[#204B86] transition hover:bg-[#EAF4FF]"
                >
                  <ImagePlus size={16} className="text-[#00A0E3]" />
                  {imagePreview ? "Change Image" : "Upload Image"}
                </button>

                <div className="mt-3 text-center">
                  <p className="text-sm font-semibold text-[#204B86]">
                    Recommended Size:{" "}
                    <span className="text-[#00A0E3]">
                      300 × 200 px
                    </span>
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Aspect Ratio: <strong>3 : 2</strong> · JPG, PNG, WEBP
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Maximum file size: 200 KB
                  </p>
                </div>

                <p className="mt-2 text-center text-xs text-slate-400">
                  Images larger than 200 KB will be compressed automatically.
                </p>
              </div>

              {/* FORM FIELDS */}
              <div className="col-span-2 space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Image Title
                  </label>

                  <Input
                    placeholder="Enter Image Title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        title: e.target.value,
                      })
                    }
                    className="h-11 w-full rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Gallery Category
                  </label>

                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value,
                      })
                    }
                    className="h-11 w-full rounded-lg border border-[#D7EAFB] bg-white px-4 text-sm text-[#14284B] outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/20"
                  >
                    <option value="">
                      Select Gallery Category
                    </option>

                    {categories.map((category: any) => (
                      <option
                        key={category.id}
                        value={category.gallery_category_name}
                      >
                        {category.gallery_category_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Image Description
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Enter Image Description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    className="w-full resize-y rounded-lg border border-[#D7EAFB] bg-white px-4 py-3 text-sm text-[#14284B] outline-none transition placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/20"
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
                  ? "Please wait..."
                  : editingId
                  ? "Update Gallery Image"
                  : "Save Gallery Image"}
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>

      {/* ================= GALLERY IMAGES TABLE ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              Added Gallery Images
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage gallery images.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    IMAGE
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    TITLE
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    CATEGORY
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    DESCRIPTION
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentImages.length > 0 ? (
                  currentImages.map((item: any) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >
                      <td className="px-6 py-4">
                        <div className="h-14 w-14 overflow-hidden rounded-lg border border-[#D7EAFB] bg-white">
                          <img
                            src={`${API_BASE_URL}/files/${encodeURIComponent(item.image_url)}`}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-[#14284B]">
                        {item.title}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {item.gallery_category_name}
                      </td>

                      <td className="max-w-md px-6 py-4 text-sm text-slate-600">
                        {item.description}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(item)}
                            className="rounded-lg border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF]"
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg border-red-200 text-red-600 hover:bg-red-50"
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
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Gallery Images Found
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

export default GalleryImage;
