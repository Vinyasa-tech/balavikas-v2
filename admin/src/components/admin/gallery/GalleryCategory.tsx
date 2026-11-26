
import React, { useEffect, useState } from "react";
import {
  FolderOpen,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import {
  saveGalleryCategory,
  getGalleryCategory,
  updateGalleryCategory,
  deleteGalleryCategory,
} from "@/services/galleryCategoryApi";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Pagination from "@/components/admin/pagination/Pagination";

const GalleryCategory = () => {
  const [formData, setFormData] = useState({
    categoryName: "",
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<number | null>(null);

  const categoriesPerPage = 10;

  const totalPages = Math.ceil(
    categories.length / categoriesPerPage
  );

  const startIndex = (currentPage - 1) * categoriesPerPage;

  const currentCategories = categories.slice(
    startIndex,
    startIndex + categoriesPerPage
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

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      const res = await getGalleryCategory();
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setFormData({ categoryName: "" });
    setEditingId(null);
  };

  // SAVE / UPDATE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.categoryName.trim()) {
      alert("Category Name is required");
      return;
    }

    try {
      if (editingId) {
        await updateGalleryCategory(String(editingId), {
          categoryName: formData.categoryName.trim(),
        });

        alert("Gallery Category Updated");
      } else {
        await saveGalleryCategory({
          categoryName: formData.categoryName.trim(),
        });

        alert("Gallery Category Added");
      }

      await fetchCategories();
      resetForm();
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  const handleEdit = (item: any) => {
    setFormData({
      categoryName: item.gallery_category_name,
    });

    setEditingId(item.id);
  };

  // DELETE
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete Category?")) return;

    try {
      await deleteGalleryCategory(String(id));
      await fetchCategories();

      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      console.log(error);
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

          <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

          <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
            <FolderOpen className="h-8 w-8 text-white" />
          </div>

          <div className="relative z-10 min-w-0">
            <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
              Gallery Management
            </span>

            <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
              Gallery Categories
            </h1>

            <p className="mt-1 text-sm text-slate-600">
              Create and manage gallery categories.
            </p>
          </div>
        </div>
      </div>

      {/* ================= FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update Gallery Category" : "Add Gallery Category"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter a category name for your gallery images.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                Gallery Category Name
              </label>

              <Input
                placeholder="Campus Events"
                value={formData.categoryName}
                onChange={(e) =>
                  setFormData({
                    categoryName: e.target.value,
                  })
                }
                className="h-11 w-full rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
              />
            </div>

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
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-7 text-white shadow-sm hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />
                {editingId
                  ? "Update Gallery Category"
                  : "Save Gallery Category"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* ================= TABLE ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              Added Gallery Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage gallery categories.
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
                    CATEGORY NAME
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentCategories.length > 0 ? (
                  currentCategories.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-[#14284B]">
                        {item.gallery_category_name}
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
                      colSpan={3}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Gallery Categories Found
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

export default GalleryCategory;
