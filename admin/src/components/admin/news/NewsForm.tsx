
import React, { useState, useEffect, useRef } from "react";

import {
  Save,
  Plus,
  Trash2,
  PencilLine,
 FolderOpen,
} from "lucide-react";

import {
  getNews,
  saveNews,
  updateNews,
  deleteNews,
} from "@/services/newsApi";

import { API_BASE_URL } from "@/config/constants";

import { getNewsCategory } from "@/services/newsCategoryApi";

import imageCompression from "browser-image-compression";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import Pagination from "@/components/admin/pagination/Pagination";

const NewsForm = () => {
  const newsPageRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    date: "",
    bannerImage: null as File | null,
    videoUrl: "",
    paragraphs: [""],
  });

  const [newsList, setNewsList] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [oldBanner, setOldBanner] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const newsPerPage = 10;

  const totalPages = Math.ceil(newsList.length / newsPerPage);
  const startIndex = (currentPage - 1) * newsPerPage;

  const currentNews = newsList.slice(
    startIndex,
    startIndex + newsPerPage
  );

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      const res = await getNewsCategory();
      setCategories(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Category Error:", error);
    }
  };

  // FETCH NEWS
  const fetchNews = async () => {
    try {
      const res = await getNews();
      setNewsList(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("News Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchNews();
  }, []);

  // PAGINATION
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

  // ADD PARAGRAPH
  const addParagraph = () => {
    setFormData((prev) => ({
      ...prev,
      paragraphs: [...prev.paragraphs, ""],
    }));
  };

  // REMOVE PARAGRAPH
  const removeParagraph = (index: number) => {
    if (formData.paragraphs.length === 1) return;

    const updated = [...formData.paragraphs];
    updated.splice(index, 1);

    setFormData((prev) => ({
      ...prev,
      paragraphs: updated,
    }));
  };

  // UPDATE PARAGRAPH
  const updateParagraph = (index: number, value: string) => {
    const updated = [...formData.paragraphs];
    updated[index] = value;

    setFormData((prev) => ({
      ...prev,
      paragraphs: updated,
    }));
  };

  // IMAGE COMPRESSION
  const handleBannerImage = async (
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
          `Banner image compressed successfully!\n\n` +
          `Original size: ${Math.round(originalSize / 1024)} KB\n` +
          `Compressed size: ${Math.round(finalFile.size / 1024)} KB`
        );
      } catch (error) {
        console.error("Image compression failed:", error);
        alert("Failed to compress banner image.");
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
      bannerImage: finalFile,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      date: "",
      bannerImage: null,
      videoUrl: "",
      paragraphs: [""],
    });

    setEditingId(null);
    setOldBanner("");
  };

  // SAVE / UPDATE NEWS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("News title is required.");
      return;
    }

    if (!formData.category) {
      alert("Please select a category.");
      return;
    }

    if (!formData.date) {
      alert("Please select the news date.");
      return;
    }

    if (!formData.paragraphs.some((p) => p.trim())) {
      alert("Please enter news content.");
      return;
    }

    try {
      setIsSaving(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("date", formData.date);
      data.append("videoUrl", formData.videoUrl.trim());

      data.append(
        "paragraphs",
        JSON.stringify(formData.paragraphs)
      );

      if (formData.bannerImage) {
        data.append("bannerImage", formData.bannerImage);
      }

      if (editingId) {
        data.append("oldBanner", oldBanner);

        await updateNews(editingId, data);

        alert("News Updated Successfully");
      } else {
        await saveNews(data);

        alert("News Saved Successfully");
      }

      resetForm();
      await fetchNews();
    } catch (error: any) {
      console.error("News Save Error:", error);

      alert(
        error.response?.data?.message ||
        JSON.stringify(error.response?.data) ||
        "Something went wrong"
      );
    } finally {
      setIsSaving(false);
    }
  };

  // EDIT NEWS
  const handleEdit = (item: any) => {
    setOldBanner(item.banner_image || "");

    setFormData({
      title: item.title || "",
      category: item.category || "",
      description: item.description || "",
      date: item.news_date
        ? new Date(item.news_date).toISOString().split("T")[0]
        : item.date || "",
      bannerImage: null,
      videoUrl: item.video_url || "",
      paragraphs:
        Array.isArray(item.paragraphs) && item.paragraphs.length
          ? item.paragraphs
          : [""],
    });

    setEditingId(item.id);

    setTimeout(() => {
      newsPageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // DELETE NEWS
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this news?")) return;

    try {
      await deleteNews(id);
      await fetchNews();

      alert("News Deleted Successfully");
    } catch (error) {
      console.error("Delete News Error:", error);
      alert("Failed to delete news.");
    }
  };

  return (
    <div
      ref={newsPageRef}
      className="space-y-6 p-2 sm:p-4"
    >

   {/* HEADER */}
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
      <FolderOpen className="h-8 w-8 text-white" />
    </div>

    {/* TITLE */}
    <div className="relative z-10 min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        News Management
      </span>

     <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        News 
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Create and manage news categories.
      </p>
    </div>
  </div>
</div>

      {/* NEWS FORM */}
      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        
        <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update News" : "Add News"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter news details and publish announcements.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* NEWS INFORMATION */}
            <div>
              <h3 className="mb-5 border-b border-[#D7EAFB] pb-3 text-base font-bold text-[#204B86]">
                News Information
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* TITLE */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    News Title
                  </label>

                  <Input
                    placeholder="Enter News Title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        title: e.target.value,
                      })
                    }
                    className="h-11 rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

                {/* CATEGORY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Category
                  </label>

                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value,
                      })
                    }
                    className="h-11 w-full rounded-lg border border-[#D7EAFB] bg-white px-4 text-sm text-[#14284B] outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15"
                  >
                    <option value="">Select Category</option>

                    {categories.map((item: any) => (
                      <option
                        key={item.id}
                        value={item.news_category_name}
                      >
                        {item.news_category_name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DATE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    News Date
                  </label>

                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        date: e.target.value,
                      })
                    }
                    className="h-11 rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

                {/* DESCRIPTION */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Short Description
                  </label>

                  <Textarea
                    rows={3}
                    placeholder="Enter short description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    className="rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />
                </div>

                {/* EVENT VIDEO URL */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Event Video URL
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <Input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.videoUrl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        videoUrl: e.target.value,
                      })
                    }
                    className="h-11 rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    Paste a YouTube link or a direct MP4 video URL. Leave empty if this news has no video.
                  </p>
                </div>

                {/* BANNER IMAGE */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                    Banner Image
                  </label>

                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleBannerImage}
                    className="h-auto min-h-11 rounded-lg border-[#D7EAFB] py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#EAF4FF] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-[#204B86] hover:file:bg-[#DCEEFF]"
                  />

                  {editingId && oldBanner && (
                    <p className="mt-2 text-xs text-slate-500">
                      Existing banner: {oldBanner}
                    </p>
                  )}

                  {formData.bannerImage && (
                    <p className="mt-2 text-xs font-medium text-[#204B86]">
                      Selected: {formData.bannerImage.name}
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* NEWS CONTENT */}
            <div className="border-t border-[#D7EAFB] pt-7">

              <div className="mb-5">
                <h3 className="text-lg font-bold text-[#14284B]">
                  News Content
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Add detailed news content using paragraphs.
                </p>
              </div>

              <div className="space-y-5">

                {formData.paragraphs.map((paragraph, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden rounded-xl border border-[#D7EAFB] bg-[#F8FBFF] shadow-none"
                  >
                   
                    <CardContent className="p-4 sm:p-5">

                      <div className="mb-4 flex items-center justify-between gap-3">
                        <h4 className="font-semibold text-[#204B86]">
                          Paragraph {index + 1}
                        </h4>

                        {formData.paragraphs.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeParagraph(index)}
                            className="rounded-lg border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remove
                          </Button>
                        )}
                      </div>

                      <Textarea
                        rows={6}
                        placeholder={`Enter Paragraph ${index + 1}`}
                        value={paragraph}
                        onChange={(e) =>
                          updateParagraph(index, e.target.value)
                        }
                        className="rounded-lg border-[#D7EAFB] bg-white focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                      />

                    </CardContent>
                  </Card>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  onClick={addParagraph}
                  className="rounded-lg border-[#00A0E3]/40 text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Paragraph
                </Button>

              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap justify-end gap-3 border-t border-[#D7EAFB] pt-6">

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-lg border-[#D7EAFB] px-5 text-[#204B86] hover:bg-[#EAF4FF]"
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-6 text-white shadow-sm hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />
                {isSaving
                  ? "Saving..."
                  : editingId
                  ? "Update News"
                  : "Save News"}
              </Button>

            </div>

          </form>
        </CardContent>
      </Card>

      {/* ADDED NEWS */}
      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              Added News
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all published news.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[950px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    SL.NO
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    NEWS TITLE
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    BANNER
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    CATEGORY
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    VIDEO
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    DATE
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    PARAGRAPHS
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>

                </tr>
              </thead>

              <tbody>

                {newsList.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No News Available
                    </td>
                  </tr>
                ) : (
                  currentNews.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {startIndex + index + 1}
                      </td>

                      <td className="max-w-[260px] px-5 py-4 text-sm font-semibold text-[#14284B]">
                        {item.title}
                      </td>

                      <td className="px-5 py-4">
                        {item.banner_image ? (
                          <img
                            src={`${API_BASE_URL}/files/${encodeURIComponent(item.banner_image)}`}
                            alt={item.title}
                            className="h-16 w-28 rounded-lg border border-[#D7EAFB] object-cover"
                          />
                        ) : (
                          <span className="text-xs text-slate-400">
                            No Image
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full border border-[#00A0E3]/20 bg-[#EAF4FF] px-3 py-1 text-xs font-medium text-[#204B86]">
                          {item.category}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {item.video_url ? (
                          <span className="inline-flex rounded-full border border-[#00A0E3]/20 bg-[#EAF4FF] px-3 py-1 text-xs font-medium text-[#204B86]">
                            Added
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            No Video
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.news_date
                          ? new Date(item.news_date).toLocaleDateString("en-IN")
                          : ""}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {Array.isArray(item.paragraphs)
                          ? item.paragraphs.length
                          : 0}
                      </td>

                      <td className="px-5 py-4">

                        <div className="flex flex-wrap gap-2">

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(item)}
                            className="h-9 rounded-lg border-[#00A0E3]/40 text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
                          >
                            <PencilLine className="mr-2 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            className="h-9 rounded-lg border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50"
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

          {/* PAGINATION */}
          {totalPages > 0 && (
            <div className="border-t border-[#D7EAFB] px-5 py-4 sm:px-6">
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

export default NewsForm;
